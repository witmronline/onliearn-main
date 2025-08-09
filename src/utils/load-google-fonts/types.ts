export interface FontOptions {
  headline?: FontConfig;
  body?: FontConfig;
}

export interface FontConfig {
  name: string;
  weights?: (number | string)[];
  variable?: string;
  display?: string;
}
