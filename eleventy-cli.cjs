const { checkNodeVersion, exec } = require('@11ty/eleventy/cli');

// Semver excludes prereleases from Eleventy's Node version range.
if (!/^v27\.\d+\.\d+-/.test(process.version)) {
  checkNodeVersion('eleventy');
}

exec();
