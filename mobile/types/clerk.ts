export interface IClerkErrorDescription {
    code: string; //"form_identifier_not_found",
    message: string; //"Couldn't find your account.",
    longMessage: string; //"Couldn't find your account.",
    meta: any;// {"paramName": "identifier" }
}

export interface IClerkError {
  status: number;
  clerkError: boolean;
  errors: IClerkErrorDescription[];
}