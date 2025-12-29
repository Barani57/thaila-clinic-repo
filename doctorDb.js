const db = [
    {
        id: 0,
        name: "Dr. S. Shwetha",
        designation: "Consultant Obstetrician & Gynaecologist | Laparoscopic Surgeon | Infertility Specialist",
        academics: "MS (OBG), FMAS, DMAS, FRM, Diploma in Cosmetic Gynecology",
        yoe: "10+ Years Experience",
        patients: "Director, Sri Thaila Clinic",
        photo: "", // Empty - will show grey icon
        about: `Dr. Shwetha, Director of Sri Thaila Clinic, Consultant in Obstetrics and Gynaecology, holding an MBBS, MS in Obstetrics and Gynaecology, a Diploma in Cosmetic Gynaecology, a Fellowship in Laparoscopy (FMAS, DMAS), and a Fellowship in Reproductive Medicine (FRM). She specializes in managing high-risk pregnancies, performing minimal invasive surgeries and laparoscopies, and providing expert care in menopause, cancer screening, gynaecologic oncology, and colposcopy.
        
Her training in cosmetic gynaecology allows her to offer specialized care for women's intimate health, combining aesthetics with functionality. A strong advocate for safe and natural vaginal deliveries, Dr. Shwetha guides mothers with personalized support throughout pregnancy, including exercise, nutrition, and lifestyle modifications to ensure a healthy pregnancy and delivery.

She is also passionate about preventive oncology, offering comprehensive cancer screening and education to help women take proactive steps for their health. Committed to holistic, patient-centered care, Dr. Shwetha focuses on adolescent health, nutritional and lifestyle guidance for conditions like PCOD, and empowering women to make informed health decisions. Her expertise, coupled with a compassionate and approachable demeanor, makes her a trusted and reliable healthcare provider in Obstetrics and Gynaecology.`,
        area: ["Gynaecology", "Obstetrics", "Laparoscopy", "Infertility"],
        areaDetails:[
            "Normal Deliveries",
            "Vaginal Birth after C-Section (VBAC)",
            "High Risk Pregnancies",
            "Gynaecologic Endoscopic Surgery",
            "Laparoscopic Myomectomy",
            "Total Laparoscopic Hysterectomy",
            "Endometriosis-Laparoscopic Surgery",
            "LNG–IUS Insertion",
            "Gynaecologic Oncology",
            "Hysteroscopic Polypectomy",
            "Hysteroscopic Septal Resection",
            "Hysteroscopic Fibroid Removal",
            "Tubal Recanalisation Surgery",
            "PCOS Management",
            "Fertility Treatment",
            "Menopause Management"
        ]
    }
];

if (typeof window !== 'undefined') window.db = db;
if (typeof module !== 'undefined' && module.exports) module.exports = db;