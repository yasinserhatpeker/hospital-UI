export enum RuleTypeEnum {
  HARD = "HARD",
  SOFT = "SOFT",
}

export enum PriorityEnum {
  Dusuk = "Düşük",
  Orta = "Orta",
  Yuksek = "Yüksek",
  Kritik = "Kritik",
}

export enum OffDayEnum {
  Pazartesi = "Pazartesi",
  Sali = "Salı",
  ValueCarsamba = "Çarşamba",
  Persembe = "Perşembe",
  Cuma = "Cuma",
}

export type NullEnum = null;

export enum BlankEnum {
  Value = "",
}

export interface AnesthesiaTeam {
  id: number;
  /** @maxLength 100 */
  name: string;
}

export interface Constraints {
  id: number;
  /** @maxLength 100 */
  name: string;
  description: string;
  is_active?: boolean;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  weight?: number;
  /**
   * * `HARD` - Hard Constraint (Kesin)
   * * `SOFT` - Soft Constraint(Esnek)
   */
  rule_type: RuleTypeEnum;
}

export interface OperationRoom {
  id: number;
  /** @maxLength 50 */
  name: string;
  /** @maxLength 100 */
  room_type: string;
}

export interface PatchedAnesthesiaTeam {
  id?: number;
  /** @maxLength 100 */
  name?: string;
}

export interface PatchedConstraints {
  id?: number;
  /** @maxLength 100 */
  name?: string;
  description?: string;
  is_active?: boolean;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  weight?: number;
  /**
   * * `HARD` - Hard Constraint (Kesin)
   * * `SOFT` - Soft Constraint(Esnek)
   */
  rule_type?: RuleTypeEnum;
}

export interface PatchedOperationRoom {
  id?: number;
  /** @maxLength 50 */
  name?: string;
  /** @maxLength 100 */
  room_type?: string;
}

export interface PatchedSchedule {
  id?: number;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  start_slot?: number;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  end_slot?: number;
  start_time?: string;
  end_time?: string;
  /** @format date */
  date?: string;
  room?: number;
  room_name?: string;
  surgeon?: number;
  surgeon_name?: string;
  surgery?: number;
  surgery_name?: string;
  team?: number;
  team_name?: string;
}

export interface PatchedSurgeon {
  id?: number;
  /** @maxLength 100 */
  name?: string;
  /** @maxLength 100 */
  specialty?: string;
  off_day?: OffDayEnum | BlankEnum | NullEnum | null;
}

export interface PatchedSurgery {
  id?: number;
  required_room?: number | null;
  required_room_name?: string;
  /**
   * * `Düşük` - Düşük
   * * `Orta` - Orta
   * * `Yüksek` - Yüksek
   * * `Kritik` - Kritik
   */
  priority?: PriorityEnum;
  /** @maxLength 100 */
  patient_name?: string;
  /** @maxLength 100 */
  operation_name?: string;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  duration_slots?: number;
}

export interface Schedule {
  id: number;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  start_slot: number;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  end_slot: number;
  start_time: string;
  end_time: string;
  /** @format date */
  date: string;
  room: number;
  room_name: string;
  surgeon: number;
  surgeon_name: string;
  surgery: number;
  surgery_name: string;
  team: number;
  team_name: string;
}

export interface Surgeon {
  id: number;
  /** @maxLength 100 */
  name: string;
  /** @maxLength 100 */
  specialty: string;
  off_day?: OffDayEnum | BlankEnum | NullEnum | null;
}

export interface Surgery {
  id: number;
  required_room?: number | null;
  required_room_name: string;
  /**
   * * `Düşük` - Düşük
   * * `Orta` - Orta
   * * `Yüksek` - Yüksek
   * * `Kritik` - Kritik
   */
  priority: PriorityEnum;
  /** @maxLength 100 */
  patient_name: string;
  /** @maxLength 100 */
  operation_name: string;
  /**
   * @min -2147483648
   * @max 2147483647
   */
  duration_slots: number;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title No title
 * @version 0.0.0
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * No description
     *
     * @tags constraints
     * @name ConstraintsList
     * @request GET:/api/constraints/
     * @secure
     */
    constraintsList: (params: RequestParams = {}) =>
      this.request<Constraints[], any>({
        path: `/api/constraints/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags constraints
     * @name ConstraintsCreate
     * @request POST:/api/constraints/
     * @secure
     */
    constraintsCreate: (data: Constraints, params: RequestParams = {}) =>
      this.request<Constraints, any>({
        path: `/api/constraints/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags constraints
     * @name ConstraintsRetrieve
     * @request GET:/api/constraints/{id}/
     * @secure
     */
    constraintsRetrieve: (id: number, params: RequestParams = {}) =>
      this.request<Constraints, any>({
        path: `/api/constraints/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags constraints
     * @name ConstraintsUpdate
     * @request PUT:/api/constraints/{id}/
     * @secure
     */
    constraintsUpdate: (
      id: number,
      data: Constraints,
      params: RequestParams = {},
    ) =>
      this.request<Constraints, any>({
        path: `/api/constraints/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags constraints
     * @name ConstraintsPartialUpdate
     * @request PATCH:/api/constraints/{id}/
     * @secure
     */
    constraintsPartialUpdate: (
      id: number,
      data: PatchedConstraints,
      params: RequestParams = {},
    ) =>
      this.request<Constraints, any>({
        path: `/api/constraints/${id}/`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags constraints
     * @name ConstraintsDestroy
     * @request DELETE:/api/constraints/{id}/
     * @secure
     */
    constraintsDestroy: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/constraints/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags generate-plan
     * @name GeneratePlanCreate
     * @request POST:/api/generate-plan/
     * @secure
     */
    generatePlanCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/generate-plan/`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags rooms
     * @name RoomsList
     * @request GET:/api/rooms/
     * @secure
     */
    roomsList: (params: RequestParams = {}) =>
      this.request<OperationRoom[], any>({
        path: `/api/rooms/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags rooms
     * @name RoomsCreate
     * @request POST:/api/rooms/
     * @secure
     */
    roomsCreate: (data: OperationRoom, params: RequestParams = {}) =>
      this.request<OperationRoom, any>({
        path: `/api/rooms/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags rooms
     * @name RoomsRetrieve
     * @request GET:/api/rooms/{id}/
     * @secure
     */
    roomsRetrieve: (id: number, params: RequestParams = {}) =>
      this.request<OperationRoom, any>({
        path: `/api/rooms/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags rooms
     * @name RoomsUpdate
     * @request PUT:/api/rooms/{id}/
     * @secure
     */
    roomsUpdate: (
      id: number,
      data: OperationRoom,
      params: RequestParams = {},
    ) =>
      this.request<OperationRoom, any>({
        path: `/api/rooms/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags rooms
     * @name RoomsPartialUpdate
     * @request PATCH:/api/rooms/{id}/
     * @secure
     */
    roomsPartialUpdate: (
      id: number,
      data: PatchedOperationRoom,
      params: RequestParams = {},
    ) =>
      this.request<OperationRoom, any>({
        path: `/api/rooms/${id}/`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags rooms
     * @name RoomsDestroy
     * @request DELETE:/api/rooms/{id}/
     * @secure
     */
    roomsDestroy: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/rooms/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags schedules
     * @name SchedulesList
     * @request GET:/api/schedules/
     * @secure
     */
    schedulesList: (params: RequestParams = {}) =>
      this.request<Schedule[], any>({
        path: `/api/schedules/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags schedules
     * @name SchedulesCreate
     * @request POST:/api/schedules/
     * @secure
     */
    schedulesCreate: (data: Schedule, params: RequestParams = {}) =>
      this.request<Schedule, any>({
        path: `/api/schedules/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags schedules
     * @name SchedulesRetrieve
     * @request GET:/api/schedules/{id}/
     * @secure
     */
    schedulesRetrieve: (id: number, params: RequestParams = {}) =>
      this.request<Schedule, any>({
        path: `/api/schedules/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags schedules
     * @name SchedulesUpdate
     * @request PUT:/api/schedules/{id}/
     * @secure
     */
    schedulesUpdate: (id: number, data: Schedule, params: RequestParams = {}) =>
      this.request<Schedule, any>({
        path: `/api/schedules/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags schedules
     * @name SchedulesPartialUpdate
     * @request PATCH:/api/schedules/{id}/
     * @secure
     */
    schedulesPartialUpdate: (
      id: number,
      data: PatchedSchedule,
      params: RequestParams = {},
    ) =>
      this.request<Schedule, any>({
        path: `/api/schedules/${id}/`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags schedules
     * @name SchedulesDestroy
     * @request DELETE:/api/schedules/{id}/
     * @secure
     */
    schedulesDestroy: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/schedules/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description OpenApi3 schema for this API. Format can be selected via content negotiation. - YAML: application/vnd.oai.openapi - JSON: application/vnd.oai.openapi+json
     *
     * @tags schema
     * @name SchemaRetrieve
     * @request GET:/api/schema/
     * @secure
     */
    schemaRetrieve: (
      query?: {
        format?: "json" | "yaml";
        lang?:
          | "af"
          | "ar"
          | "ar-dz"
          | "ast"
          | "az"
          | "be"
          | "bg"
          | "bn"
          | "br"
          | "bs"
          | "ca"
          | "ckb"
          | "cs"
          | "cy"
          | "da"
          | "de"
          | "dsb"
          | "el"
          | "en"
          | "en-au"
          | "en-gb"
          | "eo"
          | "es"
          | "es-ar"
          | "es-co"
          | "es-mx"
          | "es-ni"
          | "es-ve"
          | "et"
          | "eu"
          | "fa"
          | "fi"
          | "fr"
          | "fy"
          | "ga"
          | "gd"
          | "gl"
          | "he"
          | "hi"
          | "hr"
          | "hsb"
          | "hu"
          | "hy"
          | "ia"
          | "id"
          | "ig"
          | "io"
          | "is"
          | "it"
          | "ja"
          | "ka"
          | "kab"
          | "kk"
          | "km"
          | "kn"
          | "ko"
          | "ky"
          | "lb"
          | "lt"
          | "lv"
          | "mk"
          | "ml"
          | "mn"
          | "mr"
          | "ms"
          | "my"
          | "nb"
          | "ne"
          | "nl"
          | "nn"
          | "os"
          | "pa"
          | "pl"
          | "pt"
          | "pt-br"
          | "ro"
          | "ru"
          | "sk"
          | "sl"
          | "sq"
          | "sr"
          | "sr-latn"
          | "sv"
          | "sw"
          | "ta"
          | "te"
          | "tg"
          | "th"
          | "tk"
          | "tr"
          | "tt"
          | "udm"
          | "ug"
          | "uk"
          | "ur"
          | "uz"
          | "vi"
          | "zh-hans"
          | "zh-hant";
      },
      params: RequestParams = {},
    ) =>
      this.request<Record<string, any>, any>({
        path: `/api/schema/`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeons
     * @name SurgeonsList
     * @request GET:/api/surgeons/
     * @secure
     */
    surgeonsList: (params: RequestParams = {}) =>
      this.request<Surgeon[], any>({
        path: `/api/surgeons/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeons
     * @name SurgeonsCreate
     * @request POST:/api/surgeons/
     * @secure
     */
    surgeonsCreate: (data: Surgeon, params: RequestParams = {}) =>
      this.request<Surgeon, any>({
        path: `/api/surgeons/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeons
     * @name SurgeonsRetrieve
     * @request GET:/api/surgeons/{id}/
     * @secure
     */
    surgeonsRetrieve: (id: number, params: RequestParams = {}) =>
      this.request<Surgeon, any>({
        path: `/api/surgeons/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeons
     * @name SurgeonsUpdate
     * @request PUT:/api/surgeons/{id}/
     * @secure
     */
    surgeonsUpdate: (id: number, data: Surgeon, params: RequestParams = {}) =>
      this.request<Surgeon, any>({
        path: `/api/surgeons/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeons
     * @name SurgeonsPartialUpdate
     * @request PATCH:/api/surgeons/{id}/
     * @secure
     */
    surgeonsPartialUpdate: (
      id: number,
      data: PatchedSurgeon,
      params: RequestParams = {},
    ) =>
      this.request<Surgeon, any>({
        path: `/api/surgeons/${id}/`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeons
     * @name SurgeonsDestroy
     * @request DELETE:/api/surgeons/{id}/
     * @secure
     */
    surgeonsDestroy: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/surgeons/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeries
     * @name SurgeriesList
     * @request GET:/api/surgeries/
     * @secure
     */
    surgeriesList: (params: RequestParams = {}) =>
      this.request<Surgery[], any>({
        path: `/api/surgeries/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeries
     * @name SurgeriesCreate
     * @request POST:/api/surgeries/
     * @secure
     */
    surgeriesCreate: (data: Surgery, params: RequestParams = {}) =>
      this.request<Surgery, any>({
        path: `/api/surgeries/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeries
     * @name SurgeriesRetrieve
     * @request GET:/api/surgeries/{id}/
     * @secure
     */
    surgeriesRetrieve: (id: number, params: RequestParams = {}) =>
      this.request<Surgery, any>({
        path: `/api/surgeries/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeries
     * @name SurgeriesUpdate
     * @request PUT:/api/surgeries/{id}/
     * @secure
     */
    surgeriesUpdate: (id: number, data: Surgery, params: RequestParams = {}) =>
      this.request<Surgery, any>({
        path: `/api/surgeries/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeries
     * @name SurgeriesPartialUpdate
     * @request PATCH:/api/surgeries/{id}/
     * @secure
     */
    surgeriesPartialUpdate: (
      id: number,
      data: PatchedSurgery,
      params: RequestParams = {},
    ) =>
      this.request<Surgery, any>({
        path: `/api/surgeries/${id}/`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags surgeries
     * @name SurgeriesDestroy
     * @request DELETE:/api/surgeries/{id}/
     * @secure
     */
    surgeriesDestroy: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/surgeries/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags teams
     * @name TeamsList
     * @request GET:/api/teams/
     * @secure
     */
    teamsList: (params: RequestParams = {}) =>
      this.request<AnesthesiaTeam[], any>({
        path: `/api/teams/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags teams
     * @name TeamsCreate
     * @request POST:/api/teams/
     * @secure
     */
    teamsCreate: (data: AnesthesiaTeam, params: RequestParams = {}) =>
      this.request<AnesthesiaTeam, any>({
        path: `/api/teams/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags teams
     * @name TeamsRetrieve
     * @request GET:/api/teams/{id}/
     * @secure
     */
    teamsRetrieve: (id: number, params: RequestParams = {}) =>
      this.request<AnesthesiaTeam, any>({
        path: `/api/teams/${id}/`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags teams
     * @name TeamsUpdate
     * @request PUT:/api/teams/{id}/
     * @secure
     */
    teamsUpdate: (
      id: number,
      data: AnesthesiaTeam,
      params: RequestParams = {},
    ) =>
      this.request<AnesthesiaTeam, any>({
        path: `/api/teams/${id}/`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags teams
     * @name TeamsPartialUpdate
     * @request PATCH:/api/teams/{id}/
     * @secure
     */
    teamsPartialUpdate: (
      id: number,
      data: PatchedAnesthesiaTeam,
      params: RequestParams = {},
    ) =>
      this.request<AnesthesiaTeam, any>({
        path: `/api/teams/${id}/`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags teams
     * @name TeamsDestroy
     * @request DELETE:/api/teams/{id}/
     * @secure
     */
    teamsDestroy: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/teams/${id}/`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
