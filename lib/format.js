/**
 * Shorten a todo title for display.
 *
 * Returns `title` unchanged when it fits in `maxLen` characters; otherwise
 * returns its first `maxLen` characters followed by "...". The ellipsis is
 * appended after the cut, so a truncated result is `maxLen + 3` characters.
 */
function truncateTitle(title, maxLen) {
  if (title.length <= maxLen) {
    return title;
  }
  return title.slice(0, maxLen) + '...';
}

module.exports = { truncateTitle: truncateTitle };
