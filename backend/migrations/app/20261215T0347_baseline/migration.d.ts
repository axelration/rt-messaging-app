#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/f753c90baea9e306b284e99c553969e32ffd0c96719341538bb054670b06551e/contract';
import { Migration } from '@prisma/orm-postgres/migration';
export default class M extends Migration<never, End> {
    readonly endContractJson: {
        _generated: {
            message: string;
            regenerate: string;
            warning: string;
        };
        domain: {
            namespaces: {
                public: {
                    models: {
                        Conversation: {
                            fields: {
                                createdAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                id: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                isDeleted: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                title: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                updatedAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                            };
                            relations: {
                                members: {
                                    cardinality: string;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                                messages: {
                                    cardinality: string;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                            };
                            storage: {
                                fields: {
                                    createdAt: {
                                        column: string;
                                    };
                                    id: {
                                        column: string;
                                    };
                                    isDeleted: {
                                        column: string;
                                    };
                                    title: {
                                        column: string;
                                    };
                                    updatedAt: {
                                        column: string;
                                    };
                                };
                                namespaceId: string;
                                table: string;
                            };
                        };
                        ConversationMember: {
                            fields: {
                                conversationId: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                createdAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                id: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                isDeleted: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                updatedAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                userId: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                            };
                            relations: {
                                conversation: {
                                    cardinality: string;
                                    nullable: boolean;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                                user: {
                                    cardinality: string;
                                    nullable: boolean;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                            };
                            storage: {
                                fields: {
                                    conversationId: {
                                        column: string;
                                    };
                                    createdAt: {
                                        column: string;
                                    };
                                    id: {
                                        column: string;
                                    };
                                    isDeleted: {
                                        column: string;
                                    };
                                    updatedAt: {
                                        column: string;
                                    };
                                    userId: {
                                        column: string;
                                    };
                                };
                                namespaceId: string;
                                table: string;
                            };
                        };
                        Message: {
                            fields: {
                                content: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                conversationId: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                createdAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                id: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                isDeleted: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                senderId: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                updatedAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                            };
                            relations: {
                                conversation: {
                                    cardinality: string;
                                    nullable: boolean;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                                sender: {
                                    cardinality: string;
                                    nullable: boolean;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                            };
                            storage: {
                                fields: {
                                    content: {
                                        column: string;
                                    };
                                    conversationId: {
                                        column: string;
                                    };
                                    createdAt: {
                                        column: string;
                                    };
                                    id: {
                                        column: string;
                                    };
                                    isDeleted: {
                                        column: string;
                                    };
                                    senderId: {
                                        column: string;
                                    };
                                    updatedAt: {
                                        column: string;
                                    };
                                };
                                namespaceId: string;
                                table: string;
                            };
                        };
                        User: {
                            fields: {
                                createdAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                displayName: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                email: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                id: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                isDeleted: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                password: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                refreshToken: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                role: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                uniqueCode: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                                updatedAt: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                username: {
                                    nullable: boolean;
                                    type: {
                                        codecId: string;
                                        kind: string;
                                    };
                                };
                            };
                            relations: {
                                conversations: {
                                    cardinality: string;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                                messages: {
                                    cardinality: string;
                                    on: {
                                        localFields: string[];
                                        targetFields: string[];
                                    };
                                    to: {
                                        model: string;
                                        namespace: string;
                                    };
                                };
                            };
                            storage: {
                                fields: {
                                    createdAt: {
                                        column: string;
                                    };
                                    displayName: {
                                        column: string;
                                    };
                                    email: {
                                        column: string;
                                    };
                                    id: {
                                        column: string;
                                    };
                                    isDeleted: {
                                        column: string;
                                    };
                                    password: {
                                        column: string;
                                    };
                                    refreshToken: {
                                        column: string;
                                    };
                                    role: {
                                        column: string;
                                    };
                                    uniqueCode: {
                                        column: string;
                                    };
                                    updatedAt: {
                                        column: string;
                                    };
                                    username: {
                                        column: string;
                                    };
                                };
                                namespaceId: string;
                                table: string;
                            };
                        };
                    };
                };
            };
        };
        execution: {
            executionHash: string;
            mutations: {
                defaults: ({
                    onCreate: {
                        id: string;
                        kind: string;
                        params: {
                            precision: number;
                        };
                    };
                    ref: {
                        entry: string;
                        field: string;
                        namespace: string;
                    };
                } | {
                    onCreate: {
                        id: string;
                        kind: string;
                        params?: undefined;
                    };
                    ref: {
                        entry: string;
                        field: string;
                        namespace: string;
                    };
                })[];
            };
        };
        extensions: {};
        formatVersion: number;
        meta: {};
        profileHash: string;
        requiredCapabilities: string[];
        roots: {
            Conversation: {
                model: string;
                namespace: string;
            };
            ConversationMember: {
                model: string;
                namespace: string;
            };
            Message: {
                model: string;
                namespace: string;
            };
            User: {
                model: string;
                namespace: string;
            };
        };
        storage: {
            namespaces: {
                public: {
                    entries: {
                        table: {
                            Conversation: {
                                columns: {
                                    createdAt: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            expression: string;
                                            kind: string;
                                        };
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                    id: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    isDeleted: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            kind: string;
                                            value: string;
                                        };
                                        nullable: boolean;
                                    };
                                    title: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    updatedAt: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                foreignKeys: never[];
                                indexes: never[];
                                primaryKey: {
                                    columns: string[];
                                };
                                uniques: never[];
                            };
                            ConversationMember: {
                                columns: {
                                    conversationId: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    createdAt: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            expression: string;
                                            kind: string;
                                        };
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                    id: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    isDeleted: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            kind: string;
                                            value: string;
                                        };
                                        nullable: boolean;
                                    };
                                    updatedAt: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                    userId: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                };
                                foreignKeys: {
                                    onDelete: string;
                                    onUpdate: string;
                                    source: {
                                        columns: string[];
                                        namespaceId: string;
                                        tableName: string;
                                    };
                                    target: {
                                        columns: string[];
                                        namespaceId: string;
                                        tableName: string;
                                    };
                                }[];
                                indexes: never[];
                                primaryKey: {
                                    columns: string[];
                                };
                                uniques: never[];
                            };
                            Message: {
                                columns: {
                                    content: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    conversationId: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    createdAt: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            expression: string;
                                            kind: string;
                                        };
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                    id: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    isDeleted: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            kind: string;
                                            value: string;
                                        };
                                        nullable: boolean;
                                    };
                                    senderId: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    updatedAt: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                };
                                foreignKeys: {
                                    onDelete: string;
                                    onUpdate: string;
                                    source: {
                                        columns: string[];
                                        namespaceId: string;
                                        tableName: string;
                                    };
                                    target: {
                                        columns: string[];
                                        namespaceId: string;
                                        tableName: string;
                                    };
                                }[];
                                indexes: never[];
                                primaryKey: {
                                    columns: string[];
                                };
                                uniques: never[];
                            };
                            User: {
                                columns: {
                                    createdAt: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            expression: string;
                                            kind: string;
                                        };
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                    displayName: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    email: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    id: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    isDeleted: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            kind: string;
                                            value: string;
                                        };
                                        nullable: boolean;
                                    };
                                    password: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    refreshToken: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    role: {
                                        codecId: string;
                                        dataType: string;
                                        default: {
                                            kind: string;
                                            value: string;
                                        };
                                        nullable: boolean;
                                    };
                                    uniqueCode: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                    updatedAt: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                        typeParams: {
                                            precision: number;
                                        };
                                    };
                                    username: {
                                        codecId: string;
                                        dataType: string;
                                        nullable: boolean;
                                    };
                                };
                                foreignKeys: never[];
                                indexes: {
                                    columns: string[];
                                    name: string;
                                    unique: boolean;
                                }[];
                                primaryKey: {
                                    columns: string[];
                                };
                                uniques: never[];
                            };
                        };
                    };
                    id: string;
                    kind: string;
                };
            };
            storageHash: string;
        };
        target: string;
        targetFamily: string;
    };
    get operations(): Promise<import("@prisma/orm-family-sql/family/control", { with: { "resolution-mode": "import" } }).SqlMigrationPlanOperation<import("node_modules/@prisma/orm-target-postgres/dist/planner-target-details-DHCbtFoU-BduAUjIN.mjs", { with: { "resolution-mode": "import" } }).t>>[];
}
