import riemiee from '../Media/riemiee.PNG';
import riemieePrev from '../Media/riemieePrev.jpg';

// To add a project, add an entry here. It shows on the home page and the Projects page.
// `external` links open in a new tab; others are pages on this site.
// Projects without a screenshot use drawn `art` instead: 'board', 'chart' or 'site'.
// Leave out `href` to show a project that isn't online yet; its card won't be a link.
const projects = [
  {
    name: 'Riemiee',
    description: 'Art portfolio',
    href: 'https://riemiee.github.io',
    external: true,
    image: riemieePrev,
    hoverImage: riemiee,
  },
  {
    name: 'TicTacToe',
    description: 'Tic-tac-toe where your oldest mark disappears',
    href: '/tictactoe',
    art: 'board',
  },
  {
    name: 'What If I Bought',
    description: 'How much a stock has grown since the year you could have bought it',
    href: 'https://whatifibought.rtanuarta.au',
    external: true,
    art: 'chart',
  },
  {
    name: 'Site Host',
    description: 'Websites for local businesses',
    href: 'https://sitehost.rtanuarta.au',
    external: true,
    art: 'site',
  },
];

export default projects;
