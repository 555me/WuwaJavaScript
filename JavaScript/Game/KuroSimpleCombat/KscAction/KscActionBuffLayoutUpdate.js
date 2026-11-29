"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscActionBuffLayoutUpdate = void 0;
const KSCBuffById_1 = require("../../../Core/Define/ConfigQuery/KSCBuffById");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
KscEnv_1 = require("../KscEnv");
KscUtil_1 = require("../KscUtil");
KscActionBase_1 = require("./KscActionBase");
class KscActionBuffLayoutUpdate extends KscActionBase_1.KscActionBase
{
    constructor(t)
    {
        super(MathUtils_1.MathUtils.LongToNumber(t.F4n ?? 0));
        this.Params = void 0;
        this.Params = t
    }
    async RunContent()
    {
        var t = this.KscCtrl.CurSubModel.GetLogicProxy(this.EntityId);
        void 0 === t ? (this.Warn("Skill", "刷新buff Layer时时找不到Id", ["EntityId";
this.EntityId], ["Params";
this.Params]); this.SetResult()) : (this.sjd(t), await this.Promise?.Promise)
    }
    sjd(t)
    {
        const s = this.Params.b6n;
        i = this.Params.Z0d;
        a = this.KscCtrl.CurSubModel.KscEntities.get(t);
        if (a && a.Valid)
        {
            const e = KSCBuffById_1.configKSCBuffById.GetConfig(s)?.AssetPath;
            e ? (this.Debug("Load", "战斗实体安全加载Buff开始", ["buffId", s], ["path", e]), KscUtil_1.KscUtil.AsyncLoadKscAsset(
            {
                Context: KscEnv_1.KscEnv.KscWorld,
                Id: s,
                Path: e,
                NativeContainer: KscEnv_1.KscEnv.KscWorld?.LoadedBuffDa,
                Callback: t =>
                {
                    this.KscCtrl.WorldInit ? (this.Debug("Skill", "更新Buff", ["kscEntityHandle", a], ["buffId", s], ["layerCount", i], ["path", e]), a.KscEntity.UpdateBuffWithStackNumSelf(t, i)) : this.Warn("Load", "战斗实体加载失败，KSC世界已清理");
                    this.SetResult()
                },
                FailCallback: t =>
                {
                    this.Warn("Skill", "添加buff Layout时失败,未查到资产,BuffId:" + s, ["Params";
this.Params]);
                    this.SetResult()
                },
                KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
            })) : (this.Warn("Skill", `Buff Layout时 ${s}安全加载路径非法`, ["Params";
this.Params]); this.SetResult())
        }
        else this.Warn("Skill", "刷新buff Layout时失败", ["id", t], ["Params";
this.Params]);
        this.SetResult()
    }
}
exports.KscActionBuffLayoutUpdate = KscActionBuffLayoutUpdate;
//# sourceMappingURL=KscActionBuffLayoutUpdate.js.map
