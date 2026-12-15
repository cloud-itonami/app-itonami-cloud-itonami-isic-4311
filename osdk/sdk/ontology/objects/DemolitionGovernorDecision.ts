import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DemolitionProposal } from './DemolitionProposal.js';
import type { OperatorNotification } from './OperatorNotification.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DemolitionGovernorDecision {
  export type PropertyKeys =
    | 'blockReason'
    | 'createdAt'
    | 'decisionOutcome'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazmatSurveyComplete'
    | 'notificationLeadTimeMet'
    | 'siteVerified'
    | 'unresolvedConcerns'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedProposal: $SingleLinkAccessor<DemolitionProposal>;
    readonly notifications: OperatorNotification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockReason'
     */
    readonly blockReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionOutcome'
     */
    readonly decisionOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HazmatSurveyComplete'
     */
    readonly hazmatSurveyComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NotificationLeadTimeMet'
     */
    readonly notificationLeadTimeMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteVerified'
     */
    readonly siteVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnresolvedConcerns'
     */
    readonly unresolvedConcerns: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DemolitionGovernorDecision, DemolitionGovernorDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DemolitionGovernorDecision.Props = keyof DemolitionGovernorDecision.Props,
  > = $Osdk.Instance<DemolitionGovernorDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DemolitionGovernorDecision.Props = keyof DemolitionGovernorDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DemolitionGovernorDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DemolitionGovernorDecision';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DemolitionGovernorDecision.ObjectSet;
    props: DemolitionGovernorDecision.Props;
    linksType: DemolitionGovernorDecision.Links;
    strictProps: DemolitionGovernorDecision.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DemolitionGovernorDecision';
    description: 'An immutable decision record from the Demolition Governor that hard-blocks or approves proposals based on closed-op-allowlist, site-verification, hazmat-survey, notification-lead-t';
    displayName: 'Demolition Governor Decision';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governedProposal: $ObjectMetadata.Link<DemolitionProposal, false>;
      notifications: $ObjectMetadata.Link<OperatorNotification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockReason'
       */
      blockReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionOutcome'
       */
      decisionOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazmatSurveyComplete'
       */
      hazmatSurveyComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NotificationLeadTimeMet'
       */
      notificationLeadTimeMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteVerified'
       */
      siteVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnresolvedConcerns'
       */
      unresolvedConcerns: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DemolitionGovernorDecision';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DemolitionGovernorDecision = {
  type: 'object',
  apiName: 'DemolitionGovernorDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DemolitionGovernorDecision',
  },
} satisfies DemolitionGovernorDecision & { internalDoNotUseMetadata: { rid: string } } as DemolitionGovernorDecision;
