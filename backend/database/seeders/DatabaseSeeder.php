<?php

namespace Database\Seeders;

use App\Models\Content;
use App\Models\Course;
use App\Models\Facility;
use App\Models\GalleryItem;
use App\Models\Leader;
use App\Models\Review;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Content::query()->updateOrCreate(['key' => 'college'], ['payload' => $this->college()]);
        Content::query()->updateOrCreate(['key' => 'admission'], ['payload' => $this->admission()]);
        Content::query()->updateOrCreate(['key' => 'academics'], ['payload' => $this->academics()]);

        Leader::query()->delete();
        foreach ($this->leaders() as $row) {
            Leader::query()->create($row);
        }

        Facility::query()->delete();
        foreach ($this->facilities() as $row) {
            Facility::query()->create($row);
        }

        GalleryItem::query()->delete();
        foreach ($this->gallery() as $row) {
            GalleryItem::query()->create($row);
        }

        Course::query()->delete();
        foreach ($this->courses() as $row) {
            Course::query()->create($row);
        }

        if (! Review::query()->where('email', 'published@gianjyoti.local')->exists()) {
            Review::query()->create([
                'name' => 'Wazid Hussain',
                'email' => 'published@gianjyoti.local',
                'course' => 'Student',
                'academic_year' => '',
                'title' => 'Spacious classrooms and equipped labs',
                'body' => 'The infrastructure with regards to academics is considerably good, labs are well equipped. Most of the classrooms are spacious and airy.',
                'rating' => 5,
                'status' => 'approved',
            ]);
        }
    }

    private function college(): array
    {
        return [
            'name' => 'Gian Jyoti Institute of Bachelor Education',
            'short_name' => 'Gian Jyoti',
            'tagline' => 'Quality with Excellence',
            'established' => 'October 2003',
            'place' => 'Rajol, Kangra, Himachal Pradesh',
            'address' => 'Gian Jyoti College, Rajol, Distt. Kangra, Himachal Pradesh, India',
            'pin' => '176208',
            'emails' => ['gianjyoti@ymail.com', 'info@gianjyoti.com'],
            'phone' => '92184-31945',
            'phone_tel' => '+919218431945',
            'map' => [
                'lat' => 32.175612,
                'lng' => 76.241953,
                'label' => 'Gian Jyoti College, Rajol',
            ],
            'about' => [
                'This institute came into existence by the efforts of Gian Jyoti College, Rajol, and with the courtesy of the Government of Himachal Pradesh, Himachal Pradesh University and NCTE. It started functioning in October 2003.',
                'It marches ahead with the mission to make education simple to learn and to bring out the best from every student. The vision of the authorities is to see students not only as they are, but as what they can become — excellence by effort.',
                'Gian Jyoti B.Ed. College, Rajol, is about 10 km from Kangra on the Pathankot–Mandi National Highway, and about 4 km from Gaggal towards Pathankot. The college sits in the picturesque beauty of the Dhauladhar range. Regular bus services run from Kangra, Dharamshala, Nurpur, Palampur and Dehra, and the railway station and airport are about 2 km from the campus.',
            ],
            'recognition' => 'The college received recognition from the National Council for Teacher Education (NCTE) on 5 July 2003, and affiliation to run B.Ed. classes from Himachal Pradesh University, Shimla. Admission to B.Ed. is strictly on the entrance test conducted by H.P. University. Of the 100 seats, 40 are for the Arts stream, 30 for the Medical stream and 30 for the Non-Medical stream.',
            'campus_note' => 'The campus at Rajol is spread over an area of over 3 acres, including the main building, hostel, cafeteria, garden and sports facilities. Teaching happens in 20+ classrooms and 10+ tutorial rooms, with two specialised laboratories, two computer centres with high-speed internet, a seminar hall and a large library. The entire campus is Wi-Fi enabled.',
            'stats' => [
                ['value' => '2003', 'label' => 'Started'],
                ['value' => '3+', 'label' => 'Acre campus'],
                ['value' => '20+', 'label' => 'Classrooms'],
                ['value' => '4', 'label' => 'Programmes'],
            ],
            'timeline' => [
                ['year' => '2003', 'text' => 'NCTE recognition on 5 July, and the institute begins in October.'],
                ['year' => '2003', 'text' => 'Affiliation with Himachal Pradesh University, Shimla, for B.Ed.'],
                ['year' => '2009', 'text' => 'Professional programmes in BCA and BBA are introduced.'],
                ['year' => 'Today', 'text' => 'B.Ed., J.B.T., BCA and BBA continue under the motto Quality with Excellence.'],
            ],
            'links' => [
                ['label' => 'H.P. University, Shimla', 'url' => 'https://hpuniv.ac.in/'],
                ['label' => 'H.P. Board of School Education', 'url' => 'https://hpbose.org/'],
                ['label' => 'NCTE', 'url' => 'https://ncte.gov.in/'],
            ],
        ];
    }

    private function leaders(): array
    {
        return [
            [
                'sort' => 1,
                'name' => 'Late Shri Vidya Sagar Chaudhary',
                'role' => 'Founder',
                'designation' => 'Message from the Chairman',
                'message' => 'I am happy to know that Gian Jyoti College of Education, Rajol, is bringing out another successful session of the BBA and BCA courses. Opportunities created by educational institutions give students room to fulfil their creative dreams through hard work and dedication, and they help build self-confidence.',
            ],
            [
                'sort' => 2,
                'name' => 'Vijayata Chaudhary',
                'role' => 'Principal',
                'designation' => 'Message from the Principal',
                'message' => 'Welcome to Gian Jyoti Institute of Bachelor Education, a milestone of academic excellence and extra-curricular work that has enlarged Kangra’s educational map. We are committed to a safe and intellectually challenging environment that helps students become innovative thinkers, creative problem solvers and inspired learners for the 21st century. India is remembered as a “Gian Guru”, and that is what our college name signifies. High standards in academics, co-curricular participation and responsible citizenship are the foundation here. Discipline on campus teaches time management and punctuality. Honesty and integrity should guide every student.',
            ],
            [
                'sort' => 3,
                'name' => 'Varinder Chaudhary',
                'role' => 'Managing Director',
                'designation' => 'Message from the Managing Director',
                'message' => '“The future belongs to those who believe in the beauty of their dreams.” Education carries values, traditions and the progress of humankind from one generation to the next. India is considered a “Gian Guru”, which is what our college name signifies. This campus gives students room to express their views and to grow their creative skills. I wish the students, teachers, staff and principal success, and may their hard work, dedication and love for the institute stand as an example of which Kangra Valley and Himachal can be proud.',
            ],
        ];
    }

    private function facilities(): array
    {
        return [
            ['sort' => 1, 'title' => 'Fully Wi-Fi campus', 'description' => 'The entire college campus is Wi-Fi enabled, with two computer centres on high-speed internet.'],
            ['sort' => 2, 'title' => 'Equipped laboratories', 'description' => 'Furnished IT labs and other departmental laboratories are maintained as per university norms.'],
            ['sort' => 3, 'title' => 'Library & information centre', 'description' => 'A large, computerised library holds books on education and general subjects, with a reading room for students.'],
            ['sort' => 4, 'title' => 'Playground', 'description' => 'Open space on the 3-acre campus is kept for garden and sports. The college has a reputation in sports and cultural activities.'],
            ['sort' => 5, 'title' => 'Cafeteria', 'description' => 'A cafeteria sits within the campus alongside the main building, hostel and garden.'],
            ['sort' => 6, 'title' => 'College hostel', 'description' => 'Hostel accommodation is part of the Rajol campus for students who need to stay.'],
            ['sort' => 7, 'title' => 'Common rooms', 'description' => 'Separate girls’ and boys’ common rooms, a waiting area and a staff room are part of the building.'],
            ['sort' => 8, 'title' => 'Classrooms & seminar hall', 'description' => '20+ classrooms and 10+ tutorial rooms are furnished and ventilated. Each section has its own classroom, and the campus includes a seminar hall.'],
        ];
    }

    private function gallery(): array
    {
        return [
            ['sort' => 1, 'title' => 'College steps at Rajol', 'category' => 'Campus', 'image' => '/gallery/07.jpg'],
            ['sort' => 2, 'title' => 'Grounds of the campus', 'category' => 'Campus', 'image' => '/gallery/02.jpeg'],
            ['sort' => 3, 'title' => 'Azadi ka Amrit Mahotsav', 'category' => 'Activities', 'image' => '/gallery/06.jpg'],
            ['sort' => 4, 'title' => 'Atmanirbhar Bharat posters', 'category' => 'Activities', 'image' => '/gallery/08.jpg'],
            ['sort' => 5, 'title' => 'Poster work in the library', 'category' => 'Activities', 'image' => '/gallery/10.jpg'],
            ['sort' => 6, 'title' => 'A moment of recognition', 'category' => 'Achievements', 'image' => '/gallery/05.jpeg'],
        ];
    }

    private function courses(): array
    {
        return [
            [
                'sort' => 1,
                'slug' => 'bed',
                'code' => 'B.Ed.',
                'name' => 'Bachelor of Education',
                'duration' => 'As per H.P. University',
                'seats' => '100',
                'summary' => 'A teacher-education degree whose house examination and syllabus follow Himachal Pradesh University, Summer Hill, Shimla.',
                'overview' => 'The scheme of house examination and the course for the degree of Bachelor of Education (B.Ed.) follow the syllabus laid down by Himachal Pradesh University, Summer Hill, Shimla. The college was recognised by NCTE on 5 July 2003. Of 100 seats, 40 are for Arts, 30 for Medical and 30 for Non-Medical.',
                'eligibility' => 'Admission is on merit in the entrance test conducted by H.P. University, Shimla. The test is objective (MCQ). Minimum qualifying marks are 35% (53 out of 150). For SC/ST and physically handicapped candidates the minimum is 30% (45 out of 150).',
                'age_limit' => null,
                'careers' => 'School teaching and further study in education.',
                'syllabus_url' => null,
                'highlights' => ['NCTE recognised', 'H.P. University', '100 seats', 'Arts, Medical, Non-Medical'],
                'syllabus' => [
                    ['title' => 'Courses', 'papers' => [
                        'Paper I — Education in Emerging Indian Society',
                        'Paper II — Development of the Learner and Teaching-Learning Process',
                        'Paper III — Development of the Education System of India',
                        'Paper IV — Essentials of Educational Technology',
                        'Paper V — Education in Emerging Indian Society',
                        'Paper VI — School Management (students opt for two courses at graduation level)',
                        'Paper VII (A) Teaching of Physical Science',
                        'Paper VII (B) Teaching of Life Science',
                        'Paper VII (C) Teaching of Mathematics',
                        'Paper VII (D) Teaching of Social Science',
                        'Paper VII (E) Teaching of English',
                        'Paper VII (F) Teaching of Hindi',
                        'Paper VIII (A) Work Education and Work Experience (compulsory)',
                        'Paper VIII (B) Work Education and Work Experience — grade practicum',
                        'Paper IX (A) Skill in Teaching (first teaching subject)',
                    ]],
                ],
                'fees' => [
                    'note' => 'Figures below are as published for B.Ed. (2016–18). Confirm the fee for the current session with the college office before paying. Fee may change subject to Government and University rules.',
                    'blocks' => [
                        ['title' => 'Seat streams', 'rows' => [
                            ['Arts', '40'],
                            ['Medical', '30'],
                            ['Non-Medical', '30'],
                            ['Total', '100'],
                        ]],
                        ['title' => 'Published fee (2016–18)', 'rows' => [
                            ['Tuition fee', '35,750'],
                            ['Annual charges (total)', '2,640'],
                            ['Monthly charges (total)', '6,360'],
                            ['Library security (refundable, once)', '2,000'],
                            ['Grand total', '46,750'],
                        ]],
                    ],
                ],
            ],
            [
                'sort' => 2,
                'slug' => 'bca',
                'code' => 'BCA',
                'name' => 'Bachelor of Computer Applications',
                'duration' => '3 years',
                'seats' => '40',
                'summary' => 'A three-year bachelor’s degree for students who want careers in software, networking, multimedia and the web.',
                'overview' => 'BCA is a three-year bachelor’s degree for students who wish to take up careers in the IT sector, in areas such as software, networking, multimedia and web. The duration is three years, with an examination at the end of each year. The curriculum follows university guidelines. Gian Jyoti introduced BCA in 2009.',
                'eligibility' => 'Candidates who have passed 10+2 from the H.P. Board, or any examination considered equivalent by Himachal Pradesh University, Shimla, with 50% marks (45% for SC/ST) are eligible. A foreign qualification recognised as equivalent, with the same marks, is also accepted.',
                'age_limit' => 'The maximum age for admission is 23 years. The Vice-Chancellor may permit relaxation up to a maximum of three months.',
                'careers' => 'Software, networking, multimedia, web and related IT work.',
                'syllabus_url' => 'https://gianjyoti.com/wp-content/uploads/2026/06/BCA-syllabus.pdf',
                'highlights' => ['3-year degree', '40 seats', 'IT careers', 'Since 2009'],
                'syllabus' => [
                    ['title' => 'Syllabus', 'papers' => [
                        'The detailed BCA syllabus follows Himachal Pradesh University. A PDF published by the college is linked on this page.',
                    ]],
                ],
                'fees' => [
                    'note' => 'The previous website published more than one fee table for BCA, and the totals do not all match. Treat these as reference only and confirm the current session fee with the college office. Fee may change subject to Government and University rules.',
                    'blocks' => [
                        ['title' => 'Seats', 'rows' => [
                            ['Subsidized', '30'],
                            ['Self-financing', '10'],
                            ['Total', '40'],
                        ]],
                        ['title' => 'Published tuition', 'rows' => [
                            ['Subsidized seats', '16,000'],
                            ['Non-subsidized seats', '21,000'],
                        ]],
                        ['title' => 'Annual charges', 'rows' => [
                            ['Admission fee', '1,000'],
                            ['Building fund', '1,000'],
                            ['House examination', '200'],
                            ['Identity card', '30'],
                            ['Medical fund', '100'],
                            ['Student activity fund', '200'],
                            ['Electricity & water', '200'],
                            ['Magazine & other bulletins', '120'],
                            ['Sports fund', '200'],
                            ['Cultural fund', '300'],
                            ['Library / lab security (refundable)', '2,000'],
                            ['Depreciation cost', '300'],
                            ['University exam related fee', '500'],
                            ['Annual total as printed', '6,150'],
                        ]],
                        ['title' => 'Published payable totals', 'rows' => [
                            ['Subsidized, as printed', '29,000'],
                            ['Non-subsidized, as printed', '34,000'],
                        ]],
                        ['title' => 'Semester plan as printed', 'rows' => [
                            ['Semester', 'Tuition', 'Annual', 'Monthly', 'Total'],
                            ['1st', '7,500', '3,000', '2,000', '12,500'],
                            ['2nd', '7,500', '3,000', '2,000', '12,500'],
                            ['3rd', '8,500', '4,000', '2,500', '15,000'],
                            ['4th', '8,500', '4,000', '2,500', '15,000'],
                            ['5th', '7,500', '3,000', '2,000', '12,500'],
                            ['6th', '7,500', '3,000', '2,000', '12,500'],
                            ['All semesters', '', '', '', '80,000'],
                        ]],
                    ],
                ],
            ],
            [
                'sort' => 3,
                'slug' => 'bba',
                'code' => 'BBA',
                'name' => 'Bachelor of Business Administration',
                'duration' => '3 years · 6 semesters',
                'seats' => '40',
                'summary' => 'A three-year degree for careers in marketing, personnel, international trade, advertising and finance.',
                'overview' => 'BBA is a three-year bachelor’s degree for students who wish to take up careers in the corporate sector, in areas such as marketing, personnel, international trade, advertising and finance. The curriculum, developed as per university guidelines, lays emphasis on managerial skills and professional attitudes. The programme runs over six semesters, with an examination at the end of each semester. Gian Jyoti introduced BBA in 2009.',
                'eligibility' => 'Plus Two under the 10+2 system, or an equivalent examination of a board or university established by law in India, with 50% marks (45% for Scheduled Caste / Scheduled Tribe). A recognised foreign equivalent with the same marks is also accepted. As per H.P. University rules, 75% of seats are filled from candidates who passed +2 from schools in Himachal Pradesh, and 25% on an all-India basis. The University’s 120-point roster for reservation is followed.',
                'age_limit' => 'The maximum age is 23 years on the 1st of July of the year concerned. For Scheduled Caste and Scheduled Tribe candidates the upper age limit is relaxed by three years. The Vice-Chancellor may permit further relaxation up to three months.',
                'careers' => 'Marketing, personnel, international trade, advertising, finance and related corporate work.',
                'syllabus_url' => 'https://gianjyoti.com/wp-content/uploads/2026/06/5b87c2f7ea6c0BBASYLLABUSUGCTEMPLATE19.pdf',
                'highlights' => ['6 semesters', '40 seats', 'Corporate careers', 'Since 2009'],
                'syllabus' => [
                    ['title' => 'First semester', 'papers' => ['Principles of Management', 'Business Organization', 'Business Mathematics', 'Principles of Economics', 'Communication Skills']],
                    ['title' => 'Second semester', 'papers' => ['Industrial Psychology', 'Financial Accounting', 'Principles of Marketing', 'Business Laws', 'Public Relations']],
                    ['title' => 'Third semester', 'papers' => ['Corporate Accounting', 'Business Statistics', 'Operations Management', 'Business Economics', 'Human Resource Management']],
                    ['title' => 'Fourth semester', 'papers' => ['Company Law', 'Administrative Practices', 'Cost Accounting', 'Marketing Research', 'Auditing']],
                    ['title' => 'Fifth semester', 'papers' => ['Management Control Techniques', 'Financial Management', 'Indian Business & Economy', 'Entrepreneurship & Small Business', 'Government & Business']],
                    ['title' => 'Sixth semester', 'papers' => ['Management Information System', 'Management of Foreign Trade', 'Business Data Processing', 'Income Tax', 'Basics of Computer', 'Project report and viva voce']],
                ],
                'fees' => [
                    'note' => 'Each BBA paper carries an internal assessment of 25%, based on house examinations, attendance, seminars, assignments and general conduct. The previous website published more than one fee table. Confirm the current session with the college office. Fee may change subject to Government and University rules.',
                    'blocks' => [
                        ['title' => 'Seats', 'rows' => [
                            ['Subsidized', '30'],
                            ['Self-financing', '10'],
                            ['Total', '40'],
                        ]],
                        ['title' => 'Semester plan as printed', 'rows' => [
                            ['Semester', 'Tuition', 'Annual', 'Monthly', 'Total'],
                            ['1st', '6,500', '3,000', '1,000', '10,500'],
                            ['2nd', '6,500', '3,000', '1,000', '10,500'],
                            ['3rd', '8,500', '4,000', '2,500', '15,000'],
                            ['4th', '8,500', '4,000', '2,500', '15,000'],
                            ['5th', '7,000', '3,000', '2,000', '12,000'],
                            ['6th', '7,000', '3,000', '2,000', '12,000'],
                            ['All semesters', '', '', '', '75,000'],
                        ]],
                        ['title' => 'First semester payable, as printed', 'rows' => [
                            ['Subsidized tuition', '8,500'],
                            ['Non-subsidized tuition', '11,000'],
                            ['Annual charges total', '5,880'],
                            ['Monthly charges', '720'],
                            ['University charges', '250'],
                            ['Subsidized payable', '15,350'],
                            ['Non-subsidized payable', '17,850'],
                        ]],
                        ['title' => 'Second semester onward, as printed', 'rows' => [
                            ['Subsidized payable', '13,300'],
                            ['Non-subsidized payable', '15,800'],
                        ]],
                    ],
                ],
            ],
            [
                'sort' => 4,
                'slug' => 'jbt',
                'code' => 'J.B.T.',
                'name' => 'Junior Basic Training',
                'duration' => '2 years',
                'seats' => 'Entrance merit',
                'summary' => 'A two-year elementary teacher-training diploma. Seats are filled through the entrance test of the H.P. Board of School Education, Dharamshala.',
                'overview' => 'J.B.T. (D.El.Ed. style elementary training) runs according to the syllabus of the H.P. Board of School Education, Dharamshala. Seats are filled through an entrance test conducted by the Secretary of the Board, on the Board’s own schedule. The test has 100 multiple-choice questions to be answered in 120 minutes, as a single paper.',
                'eligibility' => 'Admission is on merit in the entrance test conducted by the H.P. Board of School Education, Dharamshala.',
                'age_limit' => null,
                'careers' => 'Elementary school teaching.',
                'syllabus_url' => null,
                'highlights' => ['2-year diploma', 'H.P. Board, Dharamshala', 'Entrance test', 'Elementary teaching'],
                'syllabus' => [
                    ['title' => 'Foundation courses', 'papers' => [
                        'Education in Emerging India',
                        'Understanding the Child and the Learning Process',
                        'Educational Management at Elementary Level',
                    ]],
                    ['title' => 'Methodology', 'papers' => [
                        'Teaching of Hindi',
                        'Teaching of English',
                        'Teaching of Social Studies',
                        'Teaching of Environmental Science',
                        'Teaching of Mathematics',
                    ]],
                    ['title' => 'Additional subjects', 'papers' => [
                        'Educational Technology',
                        'Education for Peace, Values, Environment and Human Rights',
                        'Population Education',
                        'Health and Physical Education, including Yoga',
                        'Sessional work',
                        'Work Experience and Art Education',
                        'Skill in Teaching',
                    ]],
                ],
                'fees' => [
                    'note' => 'A fee table for J.B.T. was not published on the previous website. Please confirm the current fee with the college office.',
                    'blocks' => [],
                ],
            ],
        ];
    }

    private function admission(): array
    {
        return [
            'intro' => 'Admission follows the rules of Himachal Pradesh University and, for J.B.T., the H.P. Board of School Education. Bring attested documents at the time of admission. The college office at Rajol can confirm the current session’s dates.',
            'tracks' => [
                [
                    'title' => 'BBA and BCA',
                    'points' => [
                        'There is an admission test for candidates seeking BBA or BCA. The written test is 2 hours and contains 100 multiple-choice questions.',
                        'Sections cover General English, quantitative aptitude, reasoning ability and general awareness.',
                        'Written test: 100 marks. Interview: 20 marks.',
                        'Weightage: 10% of aggregate marks in matriculation, and 10% of aggregate marks in 10+2.',
                        'An additional 10% of aggregate marks is given to students who had Commerce or Mathematics at 10+2.',
                    ],
                ],
                [
                    'title' => 'B.Ed.',
                    'points' => [
                        'Admission is on merit in the entrance test conducted by H.P. University, Shimla. The test is objective (MCQ).',
                        'Minimum qualifying marks are 35% (53 out of 150).',
                        'For SC/ST and physically handicapped candidates the minimum is 30% (45 out of 150).',
                        'Of 100 seats, 40 are Arts, 30 Medical and 30 Non-Medical.',
                    ],
                ],
                [
                    'title' => 'J.B.T.',
                    'points' => [
                        'J.B.T. is a two-year diploma. Admission is on merit in the entrance test of the H.P. Board of School Education, Dharamshala.',
                        'The test has 100 questions to be answered within 120 minutes, as a single multiple-choice paper.',
                    ],
                ],
            ],
            'documents' => [
                'Attested copies of Matric and Plus Two (10+2) certificates, and a character certificate from the institution last attended.',
                'Proof of date of birth.',
                'Three passport-size colour photographs.',
                'Two self-addressed envelopes of size 28 × 13 cm, bearing a stamp of Rs. 6.',
                'For NRI, NRI-sponsored or foreign candidates: sponsorship papers, proof of NRI status (employer card, visa and passport entry, or a certificate from the Indian Embassy / High Commission), and a latest income-tax assessment order filed as a non-resident.',
            ],
        ];
    }

    private function academics(): array
    {
        return [
            'intro' => 'Learning at Gian Jyoti is participative. Group work and personal plans help students focus on their own development, with a strong emphasis on communication and presenting ideas to both small groups and larger audiences. Academic attention stays on excellence, self-confidence and leadership.',
            'sections' => [
                [
                    'title' => 'Attendance',
                    'points' => [
                        'As per university rules, a student may appear in the end-semester examination only after attending at least 75% of scheduled lectures in every subject.',
                        'Attendance at seminars and other functions organised by the institute is mandatory.',
                        'If a student stays absent for more than six consecutive days without leave, the Principal may strike the name off the college roll or impose a penalty.',
                    ],
                ],
                [
                    'title' => 'Leave',
                    'points' => [
                        'Leave should be applied for and obtained in advance, except in an emergency, when the application may be sent within two days of the student’s return.',
                        'Leave on account of sickness must be accompanied by a certificate from a registered medical practitioner.',
                        'Leave during a house examination is sanctioned by the Principal, on the recommendation of at least two tutors, and only in special cases.',
                        'A tutor may grant up to two days of leave. A longer period must be approved by the Principal.',
                    ],
                ],
                [
                    'title' => 'Identity card',
                    'points' => [
                        'Entry to the college is on production of the identity card. A student without it may be refused entry to the classroom or the college.',
                        'A duplicate card is issued on a written request, and an extra charge applies.',
                        'The card is valid only for the duration of the programme and must be surrendered to the institute when it expires.',
                    ],
                ],
                [
                    'title' => 'Computer laboratory',
                    'points' => [
                        'Lab computers are for academic and research use. Personal email, chat and games are not permitted.',
                        'Computer settings must not be changed.',
                        'Personal CDs, pen drives and memory sticks are not allowed in the computer lab.',
                        'Internet use needs the prior permission of a teacher. Accessing prohibited sites may invite a penalty or suspension.',
                    ],
                ],
                [
                    'title' => 'Evaluation',
                    'points' => [
                        'For BBA, each paper carries an internal assessment of 25%, awarded on house examinations, class attendance, seminars or assignments, and general conduct.',
                        'B.Ed. house examinations and courses follow the syllabus of Himachal Pradesh University.',
                        'J.B.T. examinations follow the syllabus of the H.P. Board of School Education, Dharamshala.',
                    ],
                ],
            ],
        ];
    }
}
