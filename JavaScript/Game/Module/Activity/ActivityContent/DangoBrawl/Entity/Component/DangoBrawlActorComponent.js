"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlActorComponent = void 0;
const UE = require("ue");
ue_1 = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
CharRenderingComponent_1 = require("../../../../../../Render/Character/Manager/CharRenderingComponent");
ActivityGameplayComponentBase_1 = require("../../../../../ActivityGamePlay/ActivityGameplayEntity/Component/ActivityGameplayComponentBase");
DangoBrawlEntityDefine_1 = require("../DangoBrawlEntityDefine");
DangoBrawlDataComponent_1 = require("./DangoBrawlDataComponent");
class DangoBrawlActorComponent extends ActivityGameplayComponentBase_1.ActivityGameplayComponentBase
{
    constructor()
    {
        super(...arguments);
        this.OC = void 0;
        this.l8S = void 0;
        this.vAa = !1;
        this._8S = void 0;
        this.u8S = 0;
        this.iHM = !1
    }
    static get Dependencies()
    {
        return [DangoBrawlDataComponent_1.DangoBrawlDataComponent]
    }
    get SpawnedActor()
    {
        return this.OC
    }
    get IsAnimationReady()
    {
        return this.iHM
    }
    GetBodyMesh()
    {
        return this.OC?.Mesh
    }
    GetBornLocationZ()
    {
        return this.u8S
    }
    GetActorLocationZ()
    {
        return void 0 !== this.OC ? this.OC.D_K2_GetActorLocation().Z : this.u8S
    }
    GetActorWorldLocation(o = 0)
    {
        var t;
        return void 0 === this.OC ? new UE.VectorDouble(0, 0; this.u8S + o) : ((t = this.OC.D_K2_GetActorLocation()).Z += o, t)
    }
    SetActorLocationZ(o)
    {
        var t;
        void 0 !== this.OC && ((t = this.OC.D_K2_GetActorLocation()).Z = o; this.OC.D_K2_SetActorLocation(t, !1, void 0, !0))
    }
    GetRootBoneTransform()
    {
        var o;
        t = this.OC?.Mesh;
        if (void 0 !== t) return o = FNameUtil_1.FNameUtil.GetDynamicFName("Root"), t.D_GetSocketTransform(o)
    }
    GetAnimInstance()
    {
        if (void 0 !== this.OC)
        {
            var o = this.OC.Mesh?.GetAnimInstance();
            if (void 0 !== o) return o;
            Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent 获取 AnimInstance 失败：AnimInstance 为空")
        }
    }
    async SpawnAsync()
    {
        if (this.vAa) return Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent 已 End，禁止 SpawnAsync"), Promise.resolve();
        if (void 0 !== this.l8S) return this.l8S.Promise;
        var o = this.OwnerEntity.CheckGetComponent(DangoBrawlDataComponent_1.DangoBrawlDataComponent);
        if (void 0 === o) return Promise.resolve();
        const t = o.Data.DangoId;
        let e = "";
        n = "";
        const i = o.Data.Identity === DangoBrawlEntityDefine_1.EDangoBrawlSide.Self;
        n = i ? (o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(t); e = o?.BlueprintPath ?? "", o?.ABpPath ?? "") : (o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(t); e = o?.BlueprintPath ?? "", o?.ABpPath ?? "");
        o = FNameUtil_1.FNameUtil.GetDynamicFName(i ? "Born_Player" : "Born_NPC");
        o = UE.KuroCollectActorComponent.GetActorWithTag(o, 0);
        let r;
        r = void 0 !== o ? o.D_GetTransformWithUpdate() : (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent 找不到出生点 Actor", ["positionTag", i ? "Born_Player" : "Born_NPC"]), new UE.TransformDouble(new UE.Rotator(0, 0, 0), new UE.VectorDouble(0, 0, 0), new UE.VectorDouble(1, 1, 1)));
        const a = new CustomPromise_1.CustomPromise;
        return this.l8S = a;
        this.u8S = r.GetTranslation().Z, e && !e.endsWith("_C") && (e += "_C"), n && !n.endsWith("_C") && (n += "_C"), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Class; o =>
        {
            this.vAa ? a.SetResult(void 0) : void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent 加载蓝图失败", ["actorClassPath", e]); a.SetResult(void 0)) : (this.OC = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, o, r, 1), void 0 === this.OC ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent Spawn 失败", ["actorClassPath", e]); a.SetResult(void 0)) : (this._8S = this.OC.GetComponentByClass(CharRenderingComponent_1.CharRenderingComponent.StaticClass()), void 0 === this._8S || this._8S.CheckInit() || this._8S.Init(7), n ? (AudioSystem_1.AudioSystem.SetRtpcValue("sys_game_3_7_tuanzi_pan", i ? -1 : 1,
            {
                Actor: this.OC
            }), ResourceSystem_1.ResourceSystem.LoadAsync(n, ue_1.Class; o =>
            {
                this.vAa || (void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent 加载动画蓝图失败", ["abpPath", n]) : (this.OC?.Mesh?.SetAnimClass(o); o = this.GetAnimInstance(); this.iHM = void 0 !== o));
                a.SetResult(void 0)
            })) : (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlActorComponent ABpPath 为空，蒙太奇将无法播放", ["dangoId", t]); a.SetResult(void 0))))
        }), a.Promise
    }
    OnEnd()
    {
        this.vAa = !0;
        this.iHM = !1, (this._8S = void 0) !== this.OC && (this.OC.K2_DestroyActor(); this.OC = void 0)
    }
}
exports.DangoBrawlActorComponent = DangoBrawlActorComponent;
//# sourceMappingURL=DangoBrawlActorComponent.js.map
