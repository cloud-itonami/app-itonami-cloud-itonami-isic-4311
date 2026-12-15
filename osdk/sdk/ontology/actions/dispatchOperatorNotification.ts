import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchOperatorNotification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchChannel: {
      displayName: 'DispatchChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageBody: {
      displayName: 'MessageBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notificationType: {
      displayName: 'NotificationType';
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
   * Creates and dispatches a notification to site operators and stakeholders regarding schedule changes, safety alerts, or coordination updates.
   */
  export interface Params {
    readonly acknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchChannel: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly messageBody: ActionParam.PrimitiveType<'string'>;

    readonly notificationType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches a notification to site operators and stakeholders regarding schedule changes, safety alerts, or coordination updates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchOperatorNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchOperatorNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and dispatches a notification to site operators and stakeholders regarding schedule changes, safety alerts, or coordination updates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} messageBody
 * @param {ActionParam.PrimitiveType<"string">} notificationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchOperatorNotification extends ActionDefinition<dispatchOperatorNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchOperatorNotification';
    description: 'Creates and dispatches a notification to site operators and stakeholders regarding schedule changes, safety alerts, or coordination updates.';
    displayName: 'Dispatch Operator Notification';
    modifiedEntities: {
      OperatorNotification: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchOperatorNotification.ParamsDefinition;
    rid: 'ri.action.dispatch-operator-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-operator-notification';

    signatures: dispatchOperatorNotification.Signatures;
  };
  apiName: 'dispatchOperatorNotification';
  type: 'action';
  unsanitizedApiName: 'dispatch-operator-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchOperatorNotification: dispatchOperatorNotification = {
  apiName: 'dispatchOperatorNotification',
  type: 'action',
  unsanitizedApiName: 'dispatch-operator-notification',
  osdkMetadata: $osdkMetadata,
};
