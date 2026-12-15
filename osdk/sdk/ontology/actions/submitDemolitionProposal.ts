import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitDemolitionProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    equipmentDispatchWindow: {
      displayName: 'EquipmentDispatchWindow';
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
    flaggedConcerns: {
      displayName: 'FlaggedConcerns';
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
    hazmatSurveyRequired: {
      displayName: 'HazmatSurveyRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalText: {
      displayName: 'ProposalText';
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
   * Creates a new demolition proposal record from the Demolition Advisor (LLM) for governor review. Proposal-only; does not finalize any engineering plan or dispatch equipment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentDispatchWindow: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedConcerns: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatSurveyRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new demolition proposal record from the Demolition Advisor (LLM) for governor review. Proposal-only; does not finalize any engineering plan or dispatch equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitDemolitionProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitDemolitionProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new demolition proposal record from the Demolition Advisor (LLM) for governor review. Proposal-only; does not finalize any engineering plan or dispatch equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentDispatchWindow
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flaggedConcerns
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazmatSurveyRequired]
 * @param {ActionParam.PrimitiveType<"string">} proposalText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitDemolitionProposal extends ActionDefinition<submitDemolitionProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitDemolitionProposal';
    description: 'Creates a new demolition proposal record from the Demolition Advisor (LLM) for governor review. Proposal-only; does not finalize any engineering plan or dispatch equipment.';
    displayName: 'Submit Demolition Proposal';
    modifiedEntities: {
      DemolitionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitDemolitionProposal.ParamsDefinition;
    rid: 'ri.action.submit-demolition-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-demolition-proposal';

    signatures: submitDemolitionProposal.Signatures;
  };
  apiName: 'submitDemolitionProposal';
  type: 'action';
  unsanitizedApiName: 'submit-demolition-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitDemolitionProposal: submitDemolitionProposal = {
  apiName: 'submitDemolitionProposal',
  type: 'action',
  unsanitizedApiName: 'submit-demolition-proposal',
  osdkMetadata: $osdkMetadata,
};
