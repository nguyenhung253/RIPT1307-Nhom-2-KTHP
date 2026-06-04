export interface TagItem {
  id: string;
  name: string;
  logo: string;
  postsCount: number;
  questionsCount: number;
  followersCount: number;
  isFollowing: boolean;
}

export const mockTagsData: TagItem[] = [
  { id: '1', name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', postsCount: 2930, questionsCount: 114, followersCount: 7913, isFollowing: false },
  { id: '2', name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', postsCount: 222, questionsCount: 8, followersCount: 6735, isFollowing: true },
  { id: '3', name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', postsCount: 588, questionsCount: 39, followersCount: 6032, isFollowing: false },
  { id: '4', name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', postsCount: 771, questionsCount: 51, followersCount: 5602, isFollowing: false },
  { id: '5', name: 'Android', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg', postsCount: 2307, questionsCount: 72, followersCount: 5482, isFollowing: false },
  { id: '6', name: 'Big Data', logo: 'https://img.icons8.com/external-flatart-icons-flat-flatarticons/128/external-big-data-digital-marketing-flatart-icons-flat-flatarticons.png', postsCount: 14, questionsCount: 1, followersCount: 5306, isFollowing: false },
  { id: '7', name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', postsCount: 639, questionsCount: 47, followersCount: 5277, isFollowing: false },
  { id: '8', name: 'ReactJS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', postsCount: 1120, questionsCount: 80, followersCount: 5122, isFollowing: true },
  { id: '9', name: 'Amazon Web Services', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', postsCount: 86, questionsCount: 3, followersCount: 5095, isFollowing: false },
  { id: '10', name: 'Docker Compose', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', postsCount: 112, questionsCount: 8, followersCount: 2791, isFollowing: false },
  { id: '11', name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg', postsCount: 1391, questionsCount: 285, followersCount: 2757, isFollowing: false },
  { id: '12', name: 'VueJS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', postsCount: 526, questionsCount: 75, followersCount: 2681, isFollowing: false },
  { id: '13', name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', postsCount: 942, questionsCount: 41, followersCount: 4890, isFollowing: false },
  { id: '14', name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', postsCount: 3412, questionsCount: 412, followersCount: 9312, isFollowing: true },
  { id: '15', name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', postsCount: 2150, questionsCount: 198, followersCount: 7120, isFollowing: false },
  { id: '16', name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', postsCount: 1045, questionsCount: 63, followersCount: 5821, isFollowing: true },
  { id: '17', name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', postsCount: 890, questionsCount: 132, followersCount: 4930, isFollowing: false },
  { id: '18', name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', postsCount: 1102, questionsCount: 145, followersCount: 6150, isFollowing: false },
  { id: '19', name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', postsCount: 421, questionsCount: 28, followersCount: 3410, isFollowing: false },
  { id: '20', name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', postsCount: 612, questionsCount: 34, followersCount: 4520, isFollowing: false },
  { id: '21', name: 'Spring Boot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg', postsCount: 734, questionsCount: 89, followersCount: 3980, isFollowing: false },
  { id: '22', name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', postsCount: 412, questionsCount: 52, followersCount: 2910, isFollowing: false },
  { id: '23', name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', postsCount: 1150, questionsCount: 92, followersCount: 5102, isFollowing: false },
  { id: '24', name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg', postsCount: 310, questionsCount: 15, followersCount: 2130, isFollowing: false },
  { id: '25', name: 'Go (Golang)', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg', postsCount: 512, questionsCount: 22, followersCount: 3890, isFollowing: false },
  { id: '26', name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', postsCount: 298, questionsCount: 19, followersCount: 4120, isFollowing: false },
  { id: '27', name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', postsCount: 184, questionsCount: 11, followersCount: 2940, isFollowing: false },
  { id: '28', name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', postsCount: 912, questionsCount: 84, followersCount: 6120, isFollowing: true },
  { id: '29', name: 'Sass', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg', postsCount: 142, questionsCount: 5, followersCount: 1890, isFollowing: false },
  { id: '30', name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg', postsCount: 510, questionsCount: 37, followersCount: 4012, isFollowing: false },
];