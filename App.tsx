
import React from 'react';
import Header from './components/Header';
import InfoCard from './components/InfoCard';
import { 
  UserPlusIcon, 
  UserGroupIcon, 
  PencilSquareIcon, 
  BookOpenIcon, 
  AcademicCapIcon,
  NewspaperIcon,
  VideoCameraIcon,
  CalendarDaysIcon
} from './components/Icons';

const cardData = [
  {
    icon: <UserPlusIcon />,
    title: 'Student Application',
    description: 'Apply to the Educational Leadership Program as a student.',
    href: '#',
  },
  {
    icon: <UserGroupIcon />,
    title: 'Mentor Application',
    description: 'Become a mentor and guide the next generation of leaders.',
    href: '#',
  },
  {
    icon: <PencilSquareIcon />,
    title: 'Recommendation Form',
    description: 'Submit a recommendation for a prospective student or mentor.',
    href: '#',
  },
  {
    icon: <BookOpenIcon />,
    title: 'ELC Handbook',
    description: 'Access the official handbook for the council.',
    href: '#',
  },
  {
    icon: <AcademicCapIcon />,
    title: 'Student Handbook',
    description: 'Find all program guidelines and information for students.',
    href: '#',
  },
  {
    icon: <NewspaperIcon />,
    title: 'ELC Newsletters',
    description: 'Stay updated with the latest news and announcements.',
    href: '#',
  },
  {
    icon: <VideoCameraIcon />,
    title: 'Program Webinars',
    description: 'Watch past webinars and register for upcoming sessions.',
    href: '#',
  },
  {
    icon: <CalendarDaysIcon />,
    title: 'Events Calendar',
    description: 'Check the schedule for important dates and events.',
    href: '#',
  },
];

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Resource Hub</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to succeed in the Emphiglos Learning Center program, all in one place.
          </p>
        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cardData.map((card, index) => (
            <InfoCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              href={card.href}
            />
          ))}
        </div>

        <section className="mt-24 bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                The Emphiglos Learning Center (ELC) is dedicated to fostering educational leadership 
                and excellence. We provide a supportive environment where students can grow into 
                the leaders of tomorrow, guided by experienced mentors and a comprehensive curriculum.
              </p>
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <AcademicCapIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Excellence in Education</p>
                  <p className="text-sm text-gray-500">Developing future leaders since 2010</p>
                </div>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              <img 
                src="https://picsum.photos/seed/students/800/600" 
                alt="Students learning" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Emphiglos Learning Center ELC &copy; {new Date().getFullYear()}</p>
        <p>This is a clone for demonstration purposes.</p>
      </footer>
    </div>
  );
};

export default App;