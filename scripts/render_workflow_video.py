"""Render the Tudy walkthrough with synthetic UI. Run with Pillow and imageio-ffmpeg."""

from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
import math
import subprocess

from PIL import Image, ImageDraw, ImageFont
from imageio_ffmpeg import get_ffmpeg_exe


WIDTH, HEIGHT, FPS = 1280, 720, 24
SECONDS_PER_SCENE = 4
OUTPUT = Path(__file__).resolve().parents[1] / "public" / "videos"
NAV = {
    "Administrator": ["Overview", "Institute settings", "Teachers", "Students", "Classes", "QR Scanner", "Tuition Fees", "Finance", "Notices", "Analytics"],
    "Teacher": ["Overview", "My Batches", "Learning Materials", "Notices", "Payments"],
    "Student": ["Overview", "My Modules", "Attendance", "Payments", "Notices", "My Profile"],
}


@dataclass(frozen=True)
class Scene:
    title: str
    description: str
    role: str
    page: str
    panel: str
    rows: tuple[tuple[str, str, str], ...]
    action: str
    result: str
    after: tuple[tuple[str, str, str], ...] = ()


SCENES = (
    Scene("Open your workspace", "Register the institute, choose a package and create the administrator account.",
          "Administrator", "Institute settings", "Set up your institute",
          (("Institute profile", "Sample Learning Centre", "Ready"), ("Subscription package", "Growth", "Selected"), ("Administrator", "Sample Administrator", "Account setup")),
          "Open workspace", "Administrator workspace ready",
          (("Institute profile", "Sample Learning Centre", "Set up"), ("Subscription package", "Growth", "Selected"), ("Administrator", "Sample Administrator", "Workspace access"))),
    Scene("Bring your people together", "Add teachers and students, then assign them to a module and batch.",
          "Administrator", "Students", "Grade 09 · Mathematics",
          (("Sample Teacher", "Assigned teacher", "Ready"), ("Sample Student", "Student enrolment", "Ready"), ("Student QR card", "Grade 09 · Mathematics", "Not generated")),
          "Save roster", "Enrolment saved · QR card ready",
          (("Sample Teacher", "Assigned teacher", "Assigned"), ("Sample Student", "Student enrolment", "Enrolled"), ("Student QR card", "Grade 09 · Mathematics", "Ready to scan"))),
    Scene("Schedule the class", "Set the time and classroom, or include meeting details for an online class.",
          "Administrator", "Classes", "Create a Mathematics session",
          (("Class", "Mathematics · Grade 09", "Draft"), ("When", "Tuesday · 4:00 pm", "Selected"), ("Classroom", "Room 02 · On-site", "Selected")),
          "Save class", "Class added to the timetable",
          (("Class", "Mathematics · Grade 09", "Scheduled"), ("Teacher portal", "Tuesday · 4:00 pm", "Teaching schedule"), ("Student portal", "Room 02 · On-site", "Timetable"))),
    Scene("Open an assigned batch", "The teacher sees the new batch, class time and student roster.",
          "Teacher", "My Batches", "Mathematics · Grade 09",
          (("Batch", "Mathematics · Grade 09", "Assigned"), ("Next class", "Tuesday · 4:00 pm", "Room 02"), ("Students", "1 enrolled student", "Roster")),
          "Open roster", "Sample Student appears in the batch",
          (("Sample Student", "Mathematics · Grade 09", "Enrolled"), ("Teacher", "Sample Teacher", "Assigned"), ("Next class", "Tuesday · 4:00 pm", "Room 02"))),
    Scene("Check the student in", "Scan the student’s QR card, confirm the class and save attendance.",
          "Administrator", "QR Scanner", "Verify the student",
          (("QR card", "Sample Student", "Verified"), ("Current class", "Mathematics · 4:00 pm", "Selected"), ("Attendance", "Tuesday session", "Awaiting check-in")),
          "Mark present", "Attendance recorded",
          (("Student", "Sample Student", "Verified"), ("Class", "Mathematics · Grade 09", "Tuesday · 4:00 pm"), ("Attendance history", "Tuesday session", "Present"))),
    Scene("Share class notes", "The teacher opens the batch and shares a resource with its students.",
          "Teacher", "Learning Materials", "Mathematics · Learning Materials",
          (("Resource", "Algebra notes", "Draft"), ("Visibility", "Mathematics · Grade 09", "Selected"), ("File", "Algebra-notes.pdf", "Attached")),
          "Share notes", "Notes available in My Modules",
          (("Algebra notes", "Mathematics · Grade 09", "Shared"), ("File", "Algebra-notes.pdf", "Downloadable"), ("Audience", "Students in this batch", "Visible"))),
    Scene("Find the lesson", "The student opens My Modules to see the timetable and the shared notes.",
          "Student", "My Modules", "Mathematics · Grade 09",
          (("Next class", "Tuesday · 4:00 pm · Room 02", "Scheduled"), ("Class notes", "Algebra notes", "Available"), ("Attendance", "Tuesday session", "Present")),
          "Open class notes", "The shared resource is available",
          (("Resource", "Algebra-notes.pdf", "Ready to download"), ("Module", "Mathematics · Grade 09", "Enrolled"), ("Next class", "Tuesday · 4:00 pm", "On-site"))),
    Scene("Record a tuition payment", "The office records a payment and checks the updated balance.",
          "Administrator", "Tuition Fees", "Payments · Sample Student",
          (("Course fee", "LKR 5,000", "This month"), ("Payment received", "LKR 3,000", "Ready to record"), ("Outstanding fees", "LKR 5,000", "Before payment")),
          "Save payment", "LKR 2,000 outstanding · Receipt ready",
          (("Course fee", "LKR 5,000", "This month"), ("Payment recorded", "LKR 3,000", "Confirmed"), ("Outstanding fees", "LKR 2,000", "Updated"))),
    Scene("Open the receipt", "The same payment and remaining balance are visible in the student portal.",
          "Student", "Payments", "My tuition payments",
          (("Payment history", "Mathematics · LKR 3,000", "Confirmed"), ("Outstanding fees", "LKR 2,000", "Due"), ("E-receipt", "DEMO-001", "Available")),
          "View receipt", "Receipt DEMO-001",
          (("Amount received", "LKR 3,000", "Confirmed"), ("For", "Mathematics · Grade 09", "Tuition payment"), ("Remaining balance", "LKR 2,000", "Due"))),
    Scene("Review teacher payments", "Record teacher pay and see income, expenses and outstanding fees together.",
          "Administrator", "Finance", "Institute finance",
          (("Teacher pay", "Sample Teacher · LKR 12,000", "Ready to record"), ("Tuition income", "LKR 30,000", "Recorded"), ("Office expenses", "LKR 4,000", "Recorded")),
          "Record teacher pay", "Teacher payment available in the teacher portal",
          (("Teacher pay", "Sample Teacher · LKR 12,000", "Recorded"), ("Total expenses", "LKR 16,000", "Updated"), ("Tuition outstanding", "LKR 2,000", "To follow up"))),
    Scene("Publish a class notice", "Send an update to the right batch so teachers and students see it in their portals.",
          "Administrator", "Notices", "Create a notice",
          (("Title", "Next week’s revision class", "Draft"), ("Audience", "Mathematics · Grade 09", "Selected"), ("Channels", "Teacher and Student portals", "Selected")),
          "Publish notice", "Notice visible to the selected audience",
          (("Next week’s revision class", "Mathematics · Grade 09", "Published"), ("Teacher portal", "Notices", "Visible"), ("Student portal", "Notices", "Visible"))),
    Scene("Review institute activity", "Use enrolment, attendance and financial reports to decide what to follow up on.",
          "Administrator", "Analytics", "Institute performance",
          (("Student enrolment", "24 students", "Sample total"), ("Average attendance", "92%", "Sample rate"), ("Revenue", "LKR 30,000", "This month")),
          "Review finances", "Income and expenses for the selected period",
          (("Revenue", "LKR 30,000", "Recorded"), ("Expenses", "LKR 16,000", "Recorded"), ("Revenue less expenses", "LKR 14,000", "Sample total"))),
)


@lru_cache
def font(size, bold=False):
    name = "segoeuib.ttf" if bold else "segoeui.ttf"
    windows_font = Path("C:/Windows/Fonts") / name
    return ImageFont.truetype(str(windows_font) if windows_font.exists() else ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"), size)


def write(draw, pos, text, size, color, bold=False):
    draw.text(pos, text, fill=color, font=font(size, bold))


def wrap(draw, x, y, text, width, size, color, bold=False, gap=5):
    line = ""
    for word in text.split():
        next_line = f"{line} {word}".strip()
        if line and draw.textlength(next_line, font=font(size, bold)) > width:
            write(draw, (x, y), line, size, color, bold)
            y += size + gap
            line = word
        else:
            line = next_line
    if line:
        write(draw, (x, y), line, size, color, bold)
    return y + size + gap


def rect(draw, bounds, radius, color, outline=None):
    draw.rounded_rectangle(bounds, radius=radius, fill=color, outline=outline)


def make_background():
    gradient = Image.linear_gradient("L").rotate(90).resize((WIDTH, HEIGHT))
    background = Image.eval(gradient, lambda v: int(v * .72))
    image = Image.merge("RGB", tuple(Image.eval(background, lambda v, base=base, scale=scale: base + int(v*scale)) for base, scale in [(9,.12),(19,.23),(45,.43)]))
    draw = ImageDraw.Draw(image)
    for y in range(16, HEIGHT, 24):
        for x in range(16, WIDTH, 24):
            draw.ellipse((x, y, x + 1, y + 1), fill="#3c5489")
    return image


BACKGROUND = make_background()
ACTION_X, ACTION_Y = 518, 523


def make_scene(number, confirmed):
    scene = SCENES[number]
    image = BACKGROUND.copy()
    d = ImageDraw.Draw(image)
    rect(d, (40, 45, 84, 89), 12, "#2b5ce0")
    d.line([(49, 66), (62, 59), (75, 66), (62, 73), (49, 66)], fill="white", width=2)
    d.line([(54, 69), (54, 75), (62, 79), (70, 75), (70, 69)], fill="white", width=2)
    write(d, (94, 47), "Tudy", 28, "#ffffff", True)
    write(d, (43, 147), f"{number + 1:02d} / {len(SCENES):02d}", 17, "#a0c8ff", True)
    y = wrap(d, 40, 188, scene.title, 303, 48, "#ffffff", True, 7)
    wrap(d, 42, y + 17, scene.description, 304, 23, "#dce9ff", gap=8)
    for index in range(len(SCENES)):
        left = 43 + index * 23
        rect(d, (left, 647, left + 16, 650), 2, "#9cc8ff" if index <= number else "#3d5f9f")
    write(d, (43, 665), "SAMPLE WORKSPACE", 14, "#a5bcdf", True)

    # The app shell and each record are drawn from code using sample data.
    rect(d, (370, 66, 1238, 658), 24, "#f9fbff", "#91ace4")
    rect(d, (370, 66, 492, 658), 21, "#192f65")
    d.rectangle((473, 67, 493, 657), fill="#192f65")
    write(d, (382, 90), scene.role, 15, "#f6f9ff", True)
    for index, label in enumerate(NAV[scene.role]):
        item_y = 139 + 36 * index
        selected = label == scene.page
        if selected:
            rect(d, (379, item_y-3, 485, item_y+25), 7, "#355aa7")
        write(d, (385, item_y+2), label, 12, "#ffffff" if selected else "#b9c9e6", selected)
    rect(d, (382, 594, 481, 634), 8, "#263f74")
    write(d, (389, 605), "Sample account", 11, "#d7e4ff")
    d.rectangle((494, 110, 1236, 111), fill="#dbe7fa")
    write(d, (517, 82), scene.page, 18, "#112b60", True)
    write(d, (1101, 85), "Sample workspace", 13, "#4b6593")
    rect(d, (518, 130, 1212, 205), 13, "#244992")
    write(d, (538, 150), scene.panel, 26, "white", True)
    rows = scene.after if confirmed else scene.rows
    for index, (label, value, status) in enumerate(rows):
        row_y = 229 + index * 81
        rect(d, (518, row_y, 1212, row_y + 65), 10, "#ffffff", "#dce7f9")
        rect(d, (533, row_y + 16, 566, row_y + 49), 8, "#edf4ff")
        if label == "QR card":
            for dx, dy in ((0, 0), (9, 0), (0, 9)):
                d.rectangle((541+dx, row_y+24+dy, 547+dx, row_y+30+dy), outline="#2455bd", width=2)
            d.rectangle((551, row_y+34, 556, row_y+39), fill="#2455bd")
        else:
            d.ellipse((544, row_y + 26, 555, row_y + 37), outline="#315bc0", width=2)
        write(d, (581, row_y + 9), label, 16, "#18346a", True)
        write(d, (581, row_y + 33), value, 15, "#465f88")
        status_width = max(90, int(d.textlength(status, font=font(13, True))) + 22)
        rect(d, (1196-status_width, row_y+19, 1196, row_y+46), 10, "#e4f7f0" if confirmed else "#edf3ff")
        write(d, (1207-status_width, row_y+23), status, 13, "#116046" if confirmed else "#285099", True)
    if confirmed:
        rect(d, (ACTION_X, ACTION_Y, 1212, ACTION_Y+47), 9, "#dff6ec", "#a1dcc7")
        write(d, (ACTION_X+15, ACTION_Y+12), scene.result, 16, "#0c6249", True)
    else:
        button_width = int(d.textlength(scene.action, font=font(17, True))) + 32
        rect(d, (ACTION_X, ACTION_Y, ACTION_X+button_width, ACTION_Y+47), 9, "#2455bd")
        write(d, (ACTION_X+16, ACTION_Y+12), scene.action, 17, "#ffffff", True)
    return image


def render():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    frames = [(make_scene(i, False), make_scene(i, True)) for i in range(len(SCENES))]
    frames[0][0].save(OUTPUT / "tudy-workflow-poster.webp", "WEBP", quality=89)
    command = [
        get_ffmpeg_exe(), "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pixel_format", "rgb24", "-video_size", f"{WIDTH}x{HEIGHT}",
        "-framerate", str(FPS), "-i", "-", "-an", "-c:v", "libx264", "-preset", "fast",
        "-crf", "22", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(OUTPUT / "tudy-workflow.mp4"),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for index, (before, after) in enumerate(frames):
            for frame_index in range(SECONDS_PER_SCENE * FPS):
                time = frame_index / FPS
                if 1.55 <= time < 1.9:
                    image = Image.blend(before, after, (time - 1.55) / .35)
                else:
                    image = (before if time < 1.55 else after).copy()
                if index and time < .18:
                    image = Image.blend(frames[index-1][1], image, time/.18)
                if .45 <= time < 2.1:
                    t = min(1, (time-.45)/1.1)
                    progress = (1 - math.cos(t * math.pi)) / 2
                    x = 910 + (ACTION_X+23-910)*progress
                    y = 320 + (ACTION_Y+28-320)*progress
                    d = ImageDraw.Draw(image)
                    if time >= 1.55:
                        radius = int(7+24*(time-1.55))
                        d.ellipse((x-radius,y-radius,x+radius,y+radius), outline="#6295fa", width=3)
                    d.polygon([(x,y),(x,y+25),(x+7,y+19),(x+12,y+27),(x+17,y+24),(x+12,y+16),(x+22,y+15)],fill="white",outline="#102757")
                encoder.stdin.write(image.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError("FFmpeg failed to encode the walkthrough")
    print(f"Rendered {len(SCENES)} scenes in {len(SCENES)*SECONDS_PER_SCENE} seconds")


if __name__ == "__main__":
    render()
