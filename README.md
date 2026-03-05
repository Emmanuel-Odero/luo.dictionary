# Luo Dictionary

A Next.js-based dictionary application for the Luo language, featuring word definitions, voting, and community contributions.

## Features

- Word of the Day
- Search and browse Luo words
- Community voting on word definitions
- Contributor recognition
- Wallet integration

## Getting Started

### Development

First, install dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
```

This will create a static export in the `out` directory.

## Deployment

This project is configured to deploy automatically to GitHub Pages when you push to the `main` branch.

### Setup GitHub Pages

1. Go to your repository settings on GitHub
2. Navigate to **Pages** (under "Code and automation")
3. Under **Source**, select **GitHub Actions**
4. Push your code to the `main` branch
5. The GitHub Actions workflow will automatically build and deploy your site
6. Your site will be available at: `https://emmanuel-odero.github.io/luo.dictionary/`

### Manual Deployment

If you prefer to deploy manually:

```bash
npm run build
```

Then push the `out` directory to the `gh-pages` branch.

## Tech Stack

- [Next.js](https://nextjs.org) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [GitHub Pages](https://pages.github.com/) - Hosting

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
