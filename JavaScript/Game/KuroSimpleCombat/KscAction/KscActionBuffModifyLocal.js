"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscActionBuffModifyLocal = void 0;
const KSCBuffById_1 = require("../../../Core/Define/ConfigQuery/KSCBuffById");
KscEnv_1 = require("../KscEnv");
KscUtil_1 = require("../KscUtil");
KscActionBase_1 = require("./KscActionBase");
class KscActionBuffModifyLocal extends KscActionBase_1.KscActionBase
{
    constructor(s, t, i, f)
    {
        super(s);
        this.KscEntityId = 0;
        this.IsAdd = !1;
        this.BuffId = 0;
        this.KscEntityId = t;
        this.IsAdd = i;
        this.BuffId = f
    }
    async RunContent()
    {
        this.FKu(this.KscEntityId), await this.Promise?.Promise
    }
    FKu(s)
    {
        const t = this.IsAdd;
        i = this.BuffId;
        f = this.KscCtrl.CurSubModel.KscEntities.get(s);
        if (f && f.Valid)
        {
            const c = KSCBuffById_1.configKSCBuffById.GetConfig(i)?.AssetPath;
            c ? (this.Debug("Load", "战斗实体安全加载Buff开始", ["buffId", i], ["path", c]), KscUtil_1.KscUtil.AsyncLoadKscAsset(
            {
                Context: KscEnv_1.KscEnv.KscWorld,
                Id: i,
                Path: c,
                NativeContainer: KscEnv_1.KscEnv.KscWorld?.LoadedBuffDa,
                Callback: s =>
                {
                    this.KscCtrl.WorldInit ? (this.Debug("Skill", "更新Buff", ["kscEntityHandle", f], ["buffId", i], ["IsAdd", t], ["path", c]), KscEnv_1.KscEnv.KscWorld?.BuffData?.AddBuffDA(BigInt(i), s), t ? f.KscEntity.ApplyBuffSelf(s) : f.KscEntity.RemoveBuffSelf(s)) : this.Warn("Load", "战斗实体加载失败，KSC世界已清理");
                    this.SetResult()
                },
                FailCallback: s =>
                {
                    this.Warn("Skill", "添加buff失败,未查到资产,BuffId:" + i);
                    this.SetResult()
                },
                KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
            })) : (this.Error("Skill", "Buff路径非法", ["buffId", i]); this.SetResult())
        }
        else this.Warn("Skill", "刷新buff时失败", ["id", s], ["buffId";
this.BuffId]);
        this.SetResult()
    }
}
exports.KscActionBuffModifyLocal = KscActionBuffModifyLocal;
//# sourceMappingURL=KscActionBuffModifyLocal.js.map
