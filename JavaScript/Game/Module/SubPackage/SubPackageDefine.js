"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.recallIdFromDynamic = exports.isDynamicRecallId = exports.getDynamicRecallId = exports.DYNAMIC_RECALL_SUBPACKAGE_BASE = exports.KEY_SUBPACKAGE_ID = exports.clearTypeToTipsNumber = exports.SubPackageDownLoadViewOpenData = exports.SubPackageDownLoadDynamicData = void 0;
class SubPackageDownLoadDynamicData
{
    constructor()
    {
        this.VersionId = void 0;
        this.SubPackageId = void 0;
        this.Type = void 0;
        this.IsShowItem = !1;
        this.IsDynamicRecall = !1
    }
}
exports.SubPackageDownLoadDynamicData = SubPackageDownLoadDynamicData;
class SubPackageDownLoadViewOpenData
{
    constructor()
    {
        this.SubPackageIdList = void 0;
        this.IsShowCloseBtn = !0
    }
}

function getDynamicRecallId(t)
{
    return exports.DYNAMIC_RECALL_SUBPACKAGE_BASE + t
}

function isDynamicRecallId(t)
{
    return t >= exports.DYNAMIC_RECALL_SUBPACKAGE_BASE
}

function recallIdFromDynamic(t)
{
    return t - exports.DYNAMIC_RECALL_SUBPACKAGE_BASE
}
exports.SubPackageDownLoadViewOpenData = SubPackageDownLoadViewOpenData;
exports.clearTypeToTipsNumber = {
    [3]: 1,
    2: 2,
    5: 3
};
exports.KEY_SUBPACKAGE_ID = 1;
exports.DYNAMIC_RECALL_SUBPACKAGE_BASE = 1e8;
exports.getDynamicRecallId = getDynamicRecallId;
exports.isDynamicRecallId = isDynamicRecallId;
exports.recallIdFromDynamic = recallIdFromDynamic;
//# sourceMappingURL=SubPackageDefine.js.map
