export const khmerNumbers = (value: string | number) =>
  String(value).replace(/[0-9]/g, digit => '០១២៣៤៥៦៧៨៩'[Number(digit)])