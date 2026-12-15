import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeHazmatSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    containmentPlan: {
      displayName: 'ContainmentPlan';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findings: {
      displayName: 'Findings';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresRemediation: {
      displayName: 'RequiresRemediation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surveyCompletedAt: {
      displayName: 'SurveyCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    surveyType: {
      displayName: 'SurveyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a hazardous materials survey as completed and records findings, containment plan, and remediation requirements.
   */
  export interface Params {
    readonly containmentPlan: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findings: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresRemediation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surveyCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly surveyType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a hazardous materials survey as completed and records findings, containment plan, and remediation requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeHazmatSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeHazmatSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a hazardous materials survey as completed and records findings, containment plan, and remediation requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} containmentPlan
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findings
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresRemediation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyCompletedAt]
 * @param {ActionParam.PrimitiveType<"string">} surveyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeHazmatSurvey extends ActionDefinition<completeHazmatSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeHazmatSurvey';
    description: 'Marks a hazardous materials survey as completed and records findings, containment plan, and remediation requirements.';
    displayName: 'Complete Hazmat Survey';
    modifiedEntities: {
      HazmatSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: completeHazmatSurvey.ParamsDefinition;
    rid: 'ri.action.complete-hazmat-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-hazmat-survey';

    signatures: completeHazmatSurvey.Signatures;
  };
  apiName: 'completeHazmatSurvey';
  type: 'action';
  unsanitizedApiName: 'complete-hazmat-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeHazmatSurvey: completeHazmatSurvey = {
  apiName: 'completeHazmatSurvey',
  type: 'action',
  unsanitizedApiName: 'complete-hazmat-survey',
  osdkMetadata: $osdkMetadata,
};
