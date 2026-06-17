"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeNodeItemFactory = void 0;
const QuestTreeNodeContainer_1 = require("../QuestTreeNodeContainer"),
    QuestTreePictureNodeItem_1 = require("../QuestTreePictureNodeItem"),
    QuestTreeSeriesNodeItem_1 = require("../QuestTreeSeriesNodeItem"),
    QuestTreeTextNodeItem_1 = require("../QuestTreeTextNodeItem"),
    QuestTreeNodeItemLoader_1 = require("./QuestTreeNodeItemLoader");
class QuestTreeNodeItemFactory {
    constructor() {
        this.qRd = void 0
    }
    static get Instance() {
        return QuestTreeNodeItemFactory.GRd || (QuestTreeNodeItemFactory.GRd = new QuestTreeNodeItemFactory,
            QuestTreeNodeItemFactory.GRd.InitializeLoader()), QuestTreeNodeItemFactory.GRd
    }
    InitializeLoader() {
        this.qRd = new QuestTreeNodeItemLoader_1.QuestTreeNodeItemLoader, this.qRd.RegisterNodeType(1,
            QuestTreePictureNodeItem_1.QuestTreePictureNodeItem), this.qRd.RegisterNodeType(2,
            QuestTreeTextNodeItem_1.QuestTreeTextNodeItem), this.qRd.RegisterNodeType(3,
            QuestTreeSeriesNodeItem_1.QuestTreeSeriesNodeItem), this.qRd.RegisterNodeType(4,
            QuestTreeNodeContainer_1.QuestTreeNodeContainer)
    }
    async CreateAndLoadNode(e, t) {
        return await this.qRd.LoadNodeItem(e, t)
    }
    CreateLogicalNodeItem(e) {
        return this.qRd.CreateLogicalNodeItem(e)
    }
}(exports.QuestTreeNodeItemFactory = QuestTreeNodeItemFactory)
.GRd = void 0;
//# sourceMappingURL=QuestTreeNodeItemFactory.js.map
