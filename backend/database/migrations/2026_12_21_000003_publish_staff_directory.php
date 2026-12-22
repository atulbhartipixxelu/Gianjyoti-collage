<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('teachers', function (Blueprint $table) {
            $table->string('experience', 40)->nullable()->after('qualification');
            $table->string('photo_focus', 40)->nullable()->after('photo');
        });

        DB::table('teachers')
            ->where('name', 's')
            ->where('designation', 'ss')
            ->delete();

        $now = now();
        $sort = 1;
        foreach ($this->people() as $person) {
            DB::table('teachers')->insert([
                ...$person,
                'subject' => null,
                'sort' => $sort,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $sort += 1;
        }
    }

    public function down(): void
    {
        Schema::table('teachers', function (Blueprint $table) {
            $table->dropColumn(['experience', 'photo_focus']);
        });
    }

    private function people(): array
    {
        return [
            ['department' => 'teaching', 'name' => 'Babita Sharma', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'M.Sc(Maths), M.Sc(Chemistry), M.Ed., M.Phil(Edu), HP(TET)CTET', 'experience' => '14.5 Years', 'photo' => '/staff/teach-babita-sharma.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Gurmeet Singh', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'B.Ed, M.A. Education, M.A. Sociology, M.Com., NET-Education, SET-Education', 'experience' => '14 Years', 'photo' => '/staff/teach-gurmeet-singh.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Dr. Priyanka Kapoor', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'M.A.(Hindi), M.Phil(Hindi), Ph.D(Hindi), M.Ed., HP LT, (NET Exempted)', 'experience' => '14 Years', 'photo' => '/staff/teach-priyanka-kapoor.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Gopal Das', 'designation' => 'B.Ed./D.El.Ed, BBA, BCA', 'qualification' => 'M.Phil(Physical Education)', 'experience' => '14 Years', 'photo' => '/staff/teach-gopal-das.jpg', 'photo_focus' => 'center 46%'],
            ['department' => 'teaching', 'name' => 'Aditi Hans', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'M.A.(English), M.Ed. NET(Education), HPTET, CTET', 'experience' => '10Years', 'photo' => '/staff/teach-aditi-hans.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Sunil Kumar', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'M.A.(Hindi), M.Ed., TGT(TET), LT(TET)', 'experience' => '7 Years', 'photo' => '/staff/teach-sunil-kumar.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Shashi Bala', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'M.A.(English), M.A.(Political Science), PGDCA, M.Ed., HPTET', 'experience' => '7 Years', 'photo' => '/staff/teach-shashi-bala.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Ruchika Pathania', 'designation' => 'B.Ed./D.El.Ed', 'qualification' => 'M.A.(Political Science), M.Ed NET in education, H.P. TET, CTET', 'experience' => '5 Years', 'photo' => '/staff/teach-ruchika-pathania.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Asha Soni', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'M.A.(History), M.A.(Political Science), M.Ed., HPTET, JBT, TET', 'experience' => '6 Years', 'photo' => '/staff/teach-asha-soni.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Najma Sultan', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'M.Sc(Maths), M.Ed., HPTET, CTET', 'experience' => '1.5 Years', 'photo' => '/staff/teach-najma-sultan.jpg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Rajiv Sharma', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'MA, M.Ed, PGDPM & LW, P.hD in Education', 'experience' => '3 Years', 'photo' => '/staff/teach-rajiv-sharma.jpeg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Vijayata Chaudhary', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'MBA, M.Ed, M.Phill (Education), P.hD', 'experience' => '12 Years', 'photo' => '/staff/teach-vijayata-chaudhary.jpeg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Vijeyta Malhotra', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'M.A (English), M.Ed, Net Qualified', 'experience' => '3 Years', 'photo' => '/staff/teach-vijeyta-malhotra.jpeg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Babita Kaushal', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'M.Sc Math, Chem, M.Ed, M.Phill (Education)', 'experience' => '18 Years', 'photo' => '/staff/teach-babita-kaushal.jpeg', 'photo_focus' => 'center 16%'],
            ['department' => 'teaching', 'name' => 'Vijay Kumar', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'MA in Education, NET', 'experience' => '2 Months', 'photo' => '/staff/teach-vijay-kumar.jpeg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Munisha', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'B.Sc, B.Ed, M.Ed, MA Eng, NET Edu, HPTET Med.', 'experience' => '2 Months', 'photo' => '/staff/teach-munisha.jpeg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Aashmi', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'MCA', 'experience' => '1.3 Months', 'photo' => '/staff/teach-aashmi.jpeg', 'photo_focus' => 'center 12%'],
            ['department' => 'teaching', 'name' => 'Shabina sharma', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'MA, M.Ed, B.Ed, UGC NET', 'experience' => '3 Years', 'photo' => '/staff/teach-shabina-sharma.jpeg', 'photo_focus' => null],
            ['department' => 'teaching', 'name' => 'Bhawna Dadhwal', 'designation' => 'B.Ed./D.El.Ed.', 'qualification' => 'MA, M.Ed, B.Ed, UGC NET', 'experience' => '1 Month', 'photo' => '/staff/teach-bhawna-dadhwal.jpeg', 'photo_focus' => null],

            ['department' => 'bba', 'name' => 'Mr. Amit Kumar', 'designation' => 'BBA/BCA', 'qualification' => 'MBA, B.Ed., PGDBM, HPTET(Arts)', 'experience' => '7 Years', 'photo' => '/staff/amit-kumar.jpg', 'photo_focus' => null],
            ['department' => 'bba', 'name' => 'Vijesh Chaudhary', 'designation' => 'BBA/BCA', 'qualification' => 'Ph.D.(Pursuing), MBA, Diploma in Business Communication and Softskill Communication', 'experience' => '2 Years', 'photo' => '/staff/vijesh-chaudhary.jpg', 'photo_focus' => null],
            ['department' => 'bba', 'name' => 'Rani', 'designation' => 'BBA/BCA', 'qualification' => 'M.Phil. M.Com., NET, SET, BBA', 'experience' => 'Fresher', 'photo' => '/staff/rani.jpg', 'photo_focus' => null],

            ['department' => 'office', 'name' => 'mr. s. c. verma', 'designation' => 'Accountant and Administative Officer', 'qualification' => 'fresher', 'experience' => '15 Years', 'photo' => '/staff/office-sc-verma.jpg', 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. Ravi Kant', 'designation' => 'Assistant/Clerk', 'qualification' => 'fresher', 'experience' => '10 Years', 'photo' => '/staff/office-ravi-kant.jpg', 'photo_focus' => null],
            ['department' => 'office', 'name' => 'Mr. Kishori Lal', 'designation' => 'Librarian', 'qualification' => 'fresher', 'experience' => '13 Years', 'photo' => '/staff/office-kishori-lal.jpg', 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. sanjeev kumar', 'designation' => 'Librarian', 'qualification' => 'fresher', 'experience' => '6 Years', 'photo' => '/staff/office-sanjeev-kumar.jpg', 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. Shivay Mankotia', 'designation' => 'Computer Lab Assistant', 'qualification' => 'B.tech', 'experience' => null, 'photo' => '/staff/office-shivay-mankotia.jpg', 'photo_focus' => null],
            ['department' => 'office', 'name' => 'Gardener', 'designation' => 'gardener', 'qualification' => 'Under Matric', 'experience' => null, 'photo' => null, 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. keshav', 'designation' => 'chowkidar', 'qualification' => 'Under Matric', 'experience' => null, 'photo' => null, 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. pawan', 'designation' => 'sweeper', 'qualification' => 'Under Matric', 'experience' => null, 'photo' => null, 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. Ravi Kant', 'designation' => 'Assistant', 'qualification' => '10+2', 'experience' => null, 'photo' => null, 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mr. jagdish', 'designation' => 'peon', 'qualification' => 'Under Matric', 'experience' => null, 'photo' => null, 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mrs. veena', 'designation' => 'peon', 'qualification' => 'Under Matric', 'experience' => null, 'photo' => null, 'photo_focus' => null],
            ['department' => 'office', 'name' => 'mrs. kusum', 'designation' => 'peon', 'qualification' => 'Under Matric', 'experience' => null, 'photo' => null, 'photo_focus' => null],

            ['department' => 'bca', 'name' => 'Miss.Jyoti Mongra', 'designation' => 'assistant professor', 'qualification' => 'MCA, Specialization in web designing and web development, JAVA Android', 'experience' => '5 Years', 'photo' => '/staff/bca-jyoti-mongra.jpg', 'photo_focus' => null],
            ['department' => 'bca', 'name' => 'Mrs.Nandini Dhiman', 'designation' => 'assistant professor', 'qualification' => 'MCA, Specialization in web designing and Java Script', 'experience' => 'Fresher', 'photo' => '/staff/bca-nandini-dhiman.jpg', 'photo_focus' => null],
            ['department' => 'bca', 'name' => 'Mr.Shivay Mankotia', 'designation' => 'assistant professor', 'qualification' => 'B.Tech., Diploma(CSE)', 'experience' => 'Fresher', 'photo' => '/staff/bca-shivay-mankotia.jpg', 'photo_focus' => null],

            ['department' => 'bed', 'name' => 'Dr. Priyanka Kapoor', 'designation' => 'principal', 'qualification' => 'MA, M.Ed, M.Phill, Ph.D (Hindi), LT TET, HP TET, (NET Exempted)', 'experience' => '13 Years', 'photo' => '/staff/bed-priyanka-kapoor.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'mrs. vijayata chaudhary', 'designation' => 'HOD', 'qualification' => 'MBA, M.Ed, M.Phill (Education), P.hD (Pursuing)', 'experience' => '21 Years', 'photo' => null, 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mr.Gurmeet Singh', 'designation' => 'assistant professor', 'qualification' => 'M.A. Education, M.A. Sociology, M.Com., NET-Education, SET-Education', 'experience' => '14 Years', 'photo' => '/staff/bed-gurmeet-singh.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'mrs. babita sharma', 'designation' => 'assistant professor', 'qualification' => 'M.Sc, M.Ed, M.Phil Edu.', 'experience' => '15 Years', 'photo' => '/staff/bed-babita-sharma.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Vijayata Malhotra', 'designation' => 'assistant professor', 'qualification' => 'M.A.(English), M.Ed. NET(Education)', 'experience' => '11 Years', 'photo' => null, 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Aditi Hans', 'designation' => 'assistant professor', 'qualification' => 'MA (English), M.Ed. NET(Education), HPTET, CTET, NET-Education', 'experience' => '11 Years', 'photo' => '/staff/bed-aditi-hans.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Rishi Sharma', 'designation' => 'assistant professor', 'qualification' => 'Art&Craft, M.Sc(Geography)', 'experience' => '10 Years', 'photo' => null, 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Shashi Bala', 'designation' => 'assistant professor', 'qualification' => 'M.A.(English), M.A.(Political Science), PGDCA, M.Ed., HPTET', 'experience' => '8 Years', 'photo' => '/staff/bed-shashi-bala.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mr.Sunil Kumar', 'designation' => 'assistant professor', 'qualification' => 'M.A.(Hindi), M.Ed., TGT(TET), LT(TET)', 'experience' => '8 Years', 'photo' => '/staff/bed-sunil-kumar.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Asha Soni', 'designation' => 'assistant professor', 'qualification' => 'M.A.(History), M.A.(Political Science), M.Ed.HPTET, JBT TET', 'experience' => '8 Years', 'photo' => '/staff/bed-asha-soni.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Ruchika Pathania', 'designation' => 'assistant professor', 'qualification' => 'M.A.(Political Science), M.Ed NET in education, H.P. TET, CTET', 'experience' => '8 Years', 'photo' => '/staff/bed-ruchika-pathania.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Najma Sultan', 'designation' => 'assistant professor', 'qualification' => 'M.Sc(Maths), M.Ed., HPTET, CTET', 'experience' => '2 Years', 'photo' => '/staff/bed-najma-sultan.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mr.Gopal Dass', 'designation' => 'assistant professor', 'qualification' => 'M.Phil(Physical Education, M.P.Ed, D.Y.Ed, B.P.E.', 'experience' => '14 Years', 'photo' => '/staff/bed-gopal-dass.jpg', 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Deepika Dhiman', 'designation' => 'assistant professor', 'qualification' => 'B.Ed., M.A.(Edu), M.SC(geography), NET-Education', 'experience' => '1 Years', 'photo' => null, 'photo_focus' => null],
            ['department' => 'bed', 'name' => 'Mrs.Bhawna Dhadwal', 'designation' => 'assistant professor', 'qualification' => 'M.Com., M.Ed.', 'experience' => '11 Years', 'photo' => null, 'photo_focus' => null],
        ];
    }
};
