import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockReason: {
      displayName: 'BlockReason';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazmatSurveyComplete: {
      displayName: 'HazmatSurveyComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    notificationLeadTimeMet: {
      displayName: 'NotificationLeadTimeMet';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    siteVerified: {
      displayName: 'SiteVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    unresolvedConcerns: {
      displayName: 'UnresolvedConcerns';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Records a governor decision on a submitted proposal, evaluating closed-op-allowlist, site-verification, hazmat-survey, notification-lead-time, and unresolved-concern gates. Blockin
   */
  export interface Params {
    readonly blockReason: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatSurveyComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly notificationLeadTimeMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly siteVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly unresolvedConcerns?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a governor decision on a submitted proposal, evaluating closed-op-allowlist, site-verification, hazmat-survey, notification-lead-time, and unresolved-concern gates. Blockin
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a governor decision on a submitted proposal, evaluating closed-op-allowlist, site-verification, hazmat-survey, notification-lead-time, and unresolved-concern gates. Blockin
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blockReason
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazmatSurveyComplete]
 * @param {ActionParam.PrimitiveType<"boolean">} [notificationLeadTimeMet]
 * @param {ActionParam.PrimitiveType<"boolean">} siteVerified
 * @param {ActionParam.PrimitiveType<"integer">} [unresolvedConcerns]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewGovernorDecision extends ActionDefinition<reviewGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewGovernorDecision';
    description: 'Records a governor decision on a submitted proposal, evaluating closed-op-allowlist, site-verification, hazmat-survey, notification-lead-time, and unresolved-concern gates. Blockin';
    displayName: 'Review Governor Decision';
    modifiedEntities: {
      DemolitionGovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewGovernorDecision.ParamsDefinition;
    rid: 'ri.action.review-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-governor-decision';

    signatures: reviewGovernorDecision.Signatures;
  };
  apiName: 'reviewGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'review-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewGovernorDecision: reviewGovernorDecision = {
  apiName: 'reviewGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'review-governor-decision',
  osdkMetadata: $osdkMetadata,
};
