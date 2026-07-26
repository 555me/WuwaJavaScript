"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DamageModel = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ConfigReloadHub_1 = require("../../../Core/Config/ConfigReloadHub");
DamageByAll_1 = require("../../../Core/Define/ConfigQuery/DamageByAll");
DamageById_1 = require("../../../Core/Define/ConfigQuery/DamageById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
CloudGameManager_1 = require("../../Manager/CloudGameManager");
class DamageModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.z9l = void 0;
        this.Ibv = void 0
    }
    static bbv()
    {
        return Info_1.Info.IsPs5Platform() || CloudGameManager_1.CloudGameManager.IsCloudGame
    }
    OnInit()
    {
        return DamageModel.bbv() && (this.Pbv(), Info_1.Info.IsPlayInEditor) && (this.Ibv = () =>
        {
            this.OnConfigReload()
        }, ConfigReloadHub_1.ConfigReloadHub.RegisterReloadCallback(DamageModel.Abv; this.Ibv)), !0
    }
    Pbv()
    {
        const a = new Map;
        var e = Info_1.Info.IsPlayInEditor ? DamageByAll_1.configDamageByAll.GetConfigList(!1) : DamageByAll_1.configDamageByAll.GetConfigList();
        e ? e.forEach(e =>
        {
            a.set(e.Id, e)
        }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 103, "[Damage] 全量预热失败：GetConfigList 返回空，二级缓存未建立");
        this.z9l = a, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 103, `[热更][${DamageModel.Abv}] 全量预热完成`, ["二级缓存条数", a.size])
    }
    OnConfigReload()
    {
        DamageModel.bbv() && (this.Pbv(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Battle", 103, `[热更][${DamageModel.Abv}] 配置热更回调：已清空并重建全量二级缓存`)
    }
    GetDamageConfigById(e)
    {
        return DamageModel.bbv() ? 0 < e ? this.z9l.get(e) : void 0 : 0 < e ? DamageById_1.configDamageById.GetConfig(e) : void 0
    }
    OnClear()
    {
        return this.Ibv && (ConfigReloadHub_1.ConfigReloadHub.UnregisterReloadCallback(DamageModel.Abv; this.Ibv); this.Ibv = void 0);
        this.z9l?.clear(), !0
    }
}(exports.DamageModel = DamageModel).Abv = "db_damage.db";
//# sourceMappingURL=DamageModel.js.map
