const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // I will tell Webpack where the React app starts.
  entry: './src/index.jsx',

  // I will tell Webpack where to put the final build files.
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js',
    clean: true,
  },

  // I will allow imports without writing .js or .jsx.
  resolve: {
    extensions: ['.js', '.jsx'],
  },

  module: {
    rules: [
      {
        // I will use Babel for JavaScript and JSX files.
        test: /\.(js|jsx)$/,

        // I will skip node_modules.
        exclude: /node_modules/,

        // I will convert JSX and modern JavaScript.
        use: 'babel-loader',
      },
      {
        // I will allow CSS imports.
        test: /\.css$/,

        // I will inject CSS into the browser.
        use: ['style-loader', 'css-loader'],
      },
    ],
  },

  plugins: [
    // I will use public/index.html as the base HTML file.
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],

  devServer: {
    // I will run React app on port 3000.
    port: 3000,

    // I will open the browser automatically.
    open: true,

    // This is useful later when using React Router.
    historyApiFallback: true,
  },
};
