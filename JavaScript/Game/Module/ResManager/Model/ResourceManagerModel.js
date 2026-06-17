"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ResourceManagerModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MapBlockInfoAll_1 = require("../../../../Core/Define/ConfigQuery/MapBlockInfoAll");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
QuestRefMapBlockConfigAll_1 = require("../../../../Core/Define/ConfigQuery/QuestRefMapBlockConfigAll");
class ResourceManagerModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.HBm = new Map;
        this.$Bm = new Set;
        this.WBm = [];
        this.ANm = new Map;
        this.QuestsRefBlocks = new Map;
        this.BlockNeedReOpenMap = new Set
    }
    OnInit()
    {

        var e = MapBlockInfoAll_1.configMapBlockInfoAll.GetConfigList(!1);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 70, "找不到地块配置"), !1;
        for (const o of e) this.HBm.set(o.BlockId, o.PakName);
        e = QuestRefMapBlockConfigAll_1.configQuestRefMapBlockConfigAll.GetConfigList(!1);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 70, "找不到任务地块引用配置"), !1;
        for (const t of e) this.QuestsRefBlocks.set(t.QuestId, t.MapBlockId);
        return !0
    }
    FillLoginInfo(e, o)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "填充登录资源信息", ["quests", e], ["sceneInfos", o]);
        this.$Bm.clear(), e.forEach(e => this.$Bm.add(e));
        this.WBm.length = 0;
        this.WBm.push(...o)
    }
    get LoginSceneInfos()
    {

        return this.WBm
    }
    get MapBlockIdToPackName()
    {

        return this.HBm
    }
    get LoginQuests()
    {

        return this.$Bm
    }
    SetBlockDownloadState(e, o)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `设置地块下载状态: ${

e
} => ` + o);
        this.ANm.set(e, o)
    }
    GetBlockDownloadState(e)
    {

        return this.ANm.has(e) ? this.ANm.get(e) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 70, "未知或未分包的地块ID: " + e), !0)
    }
    OnClear()
    {

        return !0
    }
    OnLeaveLevel()
    {

        return !0
    }
    OnChangeMode()
    {

        return !0
    }
}
exports.ResourceManagerModel = ResourceManagerModel;
//# sourceMappingURL=ResourceManagerModel.js.map
