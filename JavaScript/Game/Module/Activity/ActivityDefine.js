"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityLogReportInfo = exports.captionDecorationResourceIdMap = exports.captionDecorationFuncMap = exports.ACTIVITY_BUBBLE_CACHE_KEY = exports.hideActivityTypeList = exports.NORMAL_MEMORY_CACHE_VIEW_COUNT = exports.LOW_MEMORY_CACHE_VIEW_COUNT = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    AnniversaryCelebrationTitleIcon_1 = require("./ActivityContent/Anniversary/Item/AnniversaryCelebrationTitleIcon");
exports.LOW_MEMORY_CACHE_VIEW_COUNT = 3, exports.NORMAL_MEMORY_CACHE_VIEW_COUNT = 10, exports.hideActivityTypeList = [Protocol_1.Aki.Protocol.uks.Proto_PhantomBattleRecord], exports.ACTIVITY_BUBBLE_CACHE_KEY = 1011, exports.captionDecorationFuncMap = new Map([
    [1, () => new AnniversaryCelebrationTitleIcon_1.AnniversaryCelebrationTitleIcon]
]), exports.captionDecorationResourceIdMap = new Map([
    [1, "UiItem_AnniversaryCelebrationTitleIcon"]
]);
class ActivityLogReportInfo {
    constructor(e, t) {
        this.Id = 0, this.Type = 0, this.Id = e, this.Type = t
    }
}
exports.ActivityLogReportInfo = ActivityLogReportInfo;
//# sourceMappingURL=ActivityDefine.js.map