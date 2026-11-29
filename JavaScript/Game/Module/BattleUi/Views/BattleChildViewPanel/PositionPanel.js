"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PositionPanel = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
Info_1 = require("../../../../../Core/Common/Info");
Stats_1 = require("../../../../../Core/Common/Stats");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
GameBudgetInterfaceController_1 = require("../../../../../Core/GameBudgetAllocator/GameBudgetInterfaceController");
Net_1 = require("../../../../../Core/Net/Net");
LoadModeManager_1 = require("../../../../../Core/Performance/LoadMode/LoadModeManager");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
BaseConfigController_1 = require("../../../../../Launcher/BaseConfig/BaseConfigController");
Platform_1 = require("../../../../../Launcher/Platform/Platform");
HotFixManager_1 = require("../../../../../Launcher/Ui/HotFix/HotFixManager");
CameraController_1 = require("../../../../Camera/CameraController");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../../Common/PublicUtil");
TimeUtil_1 = require("../../../../Common/TimeUtil");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
KscEnv_1 = require("../../../../KuroSimpleCombat/KscEnv");
ModelManager_1 = require("../../../../Manager/ModelManager");
ServerGmController_1 = require("../../../../World/Controller/ServerGmController");
FeatureRestrictionTemplate_1 = require("../../../Common/FeatureRestrictionTemplate");
LoginModel_1 = require("../../../Login/LoginModel");
BattleChildViewPanel_1 = require("./BattleChildViewPanel");
ENTITY_SCORE_PATH = "../Config/Raw/Tables/k.可视化编辑/EntityPerformanceData.json";
SIMPLE_NPC_PERFORMANCE_SCORE = 25;
LOW_SCORE_THRESHOLD = 300;
MID_SCORE_THRESHOLD = 500;
HIGH_SCORE_THRESHOLD = 600;
LOW_SCORE_COLOR = "green";
MID_SCORE_COLOR = "orange";
HIGH_SCORE_COLOR = "purple";
WARNING_COLOR = "red";
budgetName = ["Normal", "Fighting", "Cutscene"];
class PositionPanel extends BattleChildViewPanel_1.BattleChildViewPanel
{
    constructor()
    {
        super(...arguments);
        this.pet = void 0;
        this.zva = void 0;
        this.vet = void 0;
        this.lYa = void 0;
        this.bac = void 0;
        this.csu = void 0;
        this.aZy = void 0;
        this.Met = !0;
        this.ola = !1;
        this.Eet = "";
        this.Zva = "";
        this.SH = new Map;
        this.yet = 500;
        this.pk = 0;
        this.eMa = 0;
        this.tMa = 0;
        this.Lac = new Date;
        this.Hwu = "";
        this.vwv = !1;
        this.wQe = () =>
        {
            this.lhh();
            this.wac()
        };
        this.Kju = () =>
        {
            this.lhh()
        };
        this.ShowPlayerPosition = () =>
        {
            this.Met = !this.Met;
            this.pet.SetUIActive(this.Met)
        }
    }
    SetShowCameraRot(e)
    {
        this.vwv = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText]]
    }
    OnStart()
    {
        this.ola = FeatureRestrictionTemplate_1.FeatureRestrictionTemplate.TemplateForPioneerClient.Check();
        this.pet = this.GetText(0);
        this.zva = this.GetText(2);
        this.vet = this.GetText(1);
        this.lYa = this.GetText(3);
        this.bac = this.GetText(4);
        this.csu = this.GetItem(5);
        this.aZy = this.GetText(6);
        this.Hwu = TimeUtil_1.TimeUtil.GetTimeZoneOffsetString(), Info_1.Info.IsBuildShipping || this.iMa();
        this.ola ? this.Met = !0 : Info_1.Info.IsBuildShipping && (this.Met = !1);
        this.pet.SetUIActive(this.Met);
        this.zva.SetUIActive(!1);
        this.lYa?.SetUIActive(!1);
        this.csu?.SetUIActive(!1);
        this.vet.SetUIActive(!1);
        this.lhh();
        this.wac();
        this.hZy(), Macro_1.NOT_SHIPPING_ENVIRONMENT && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "fx.Niagara.Gathering 1")
    }
    hZy()
    {
        var e;
        this.aZy && (HotFixManager_1.HotFixManager.IsTierEnabled() && (e = HotFixManager_1.HotFixManager.GetLocalResourceQualityTierLabel()) ? (this.aZy.SetText(e); this.aZy.SetUIActive(!0)) : this.aZy.SetUIActive(!1))
    }
    AddEvents()
    {
        this.ChildViewData.AddCallback(0; this.wQe);
        this.ChildViewData.AddCallback(26; this.Kju), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowPlayerPosition; this.ShowPlayerPosition)
    }
    RemoveEvents()
    {
        this.ChildViewData.RemoveCallback(0; this.wQe);
        this.ChildViewData.RemoveCallback(26; this.Kju), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowPlayerPosition; this.ShowPlayerPosition)
    }
    lhh()
    {
        var e = this.ChildViewData.GetChildVisible(0);
        t = this.ChildViewData.GetChildVisible(26);
        this.vet?.SetUIActive(e && t)
    }
    wac()
    {
        var e = this.ChildViewData.GetChildVisible(0);
        this.bac?.SetUIActive(e)
    }
    OnBeforeDestroy()
    {
        this.pet = void 0;
        this.zva = void 0
    }
    OnAfterTickBattleChildViewPanel(e)
    {
        PositionPanel.vJe.Start();
        this.Rac(e);
        this.Aac(e), PositionPanel.vJe.Stop()
    }
    Rac(e)
    {
        var t, i;
        Global_1.Global.BaseCharacter && (t = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy, [e, t, i] = (this.Met && this.Iet(t, e), [(t.X / 100).toFixed(0), (t.Y / 100).toFixed(0), (t.Z / 100).toFixed(0)]); this.vet.SetText(e + `,${t},` + i))
    }
    Aac(e)
    {
        this.Lac.setTime(Date.now());
        var t = TimeUtil_1.TimeUtil.DateFormat8(this.Lac; this.Hwu);
        this.bac.SetText(t)
    }
    static vuE(e, t, i)
    {
        var r = Number(t.trim());
        e = e + ` C:${""!==t.trim()&&Number.isInteger(r)?r.toString():"N/A"} S:` + (i?.toString() ?? "N/A");
        return LoginModel_1.LoginModel.IsConfigVersionMismatch(t, i) ? `<color=red><b>${e}</b></color>` : e
    }
    Iet(t, i)
    {
        var r = t.X.toFixed(0);
        o = t.Y.toFixed(0);
        t = t.Z.toFixed(0);
        a = (this.eMa += this.rMa; this.tMa++, TimeUtil_1.TimeUtil.DateFormat2(new Date));
        s = TimeUtil_1.TimeUtil.DateFormat2(new Date(TimeUtil_1.TimeUtil.GetServerTimeStamp()));
        e = Net_1.Net.GetUnVerifiedMessageCount();
        e = 10 < e ? `
协议缓存队列长度:` + e : "";
        l = (1e3 / i).toFixed(0);
        n = ActorSystem_1.ActorSystem.Size;
        h = ActorSystem_1.ActorSystem.Capacity;
        _ = BaseConfigController_1.BaseConfigController.GetPackageConfigOrDefault("Stream");
        c = ModelManager_1.ModelManager.BulletModel?.GetBulletEntityMap().size;
        i = (this.pk += i; this.pk > this.yet && (this.pk = 0; this.UpdateEffectState(); this.oMa()), []);
        l = (i.push(`Fps:${l} Pos: (${r},${o},${t})`), CameraController_1.CameraController.MainModel?.CameraRotator?.ToUeRotator());
        if (l && this.vwv && i.push(` 
CameraRot: ` + l.ToString()), !this.ola && 0 < this.SH.size && i.push("  " + this.Zva), i.push(` 
CTime:${a}${this.Hwu}
STime:${s}
GTime:` + ModelManager_1.ModelManager.TimeOfDayModel.GameTime.HourMinuteString), !this.ola)
        {
            var r = Global_1.Global.BaseCharacter?.CharacterActorComponent?.MoveComp;
            o = (r && i.push("  Gravity:" + r.GravityDirect.ToString()), UE.CSharpBlueprintFunctionLibrary.HasCSharpEnvironmentInitialized());
            i.push(`
C# Inited:` + o);
            let e = "";
            var t = ModelManager_1.ModelManager.GameModeModel;
            o = (t && ((l = t.MapPath) && 0 < (a = l.split(/[\\/]/).filter(e => 0 < e.length)).length && (s = a[a.length - 1]; e = s.replace(/\.[^/.]+$/, "")), e || (r = t.MapConfig) && (e = r.MapId.toString())), BaseConfigController_1.BaseConfigController.GetPackageConfigOrDefault("PatchVersion"));
            l = BaseConfigController_1.BaseConfigController.GetPackageConfigOrDefault("Changelist", "");
            a = BaseConfigController_1.BaseConfigController.GetPublicValue("AppTag");
            s = cpp_1.KuroApplication.IsWithEditor();
            i.push(`
Editor: ` + s), i.push(" Branch: " + _), ServerGmController_1.ServerGmController.ShowConfigVersion && (r = PositionPanel.vuE("EditorVersion", BaseConfigController_1.BaseConfigController.GetConfigVersion("UniverseEditorVersion"), ModelManager_1.ModelManager.LoginModel.ServerUniverseEditorVersion), i.push(`
` + r)), s || (i.push(`
PatchVer: ` + o), i.push(" Changelist: " + l), i.push(" Tag: " + a)), t?.UseWorldPartition && 0 < (r = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2)) && (s = ModelManager_1.ModelManager.AreaModel.GetArea(r), i.push(`
Second Map Name: ` + s?.ActorLabel));
            e = e || "Unknown", i.push(`
Map Name: ` + e)
        }
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT && (UE.KismetSystemLibrary.GetConsoleVariableIntValue("fx.Niagara.Gathering") ? (o = UE.NiagaraFunctionLibrary.GetGlobalInfo(), i.push(`
TotalActive:${o.GlobalTotalActive} TotalScalability:${o.GlobalTotalScalability}
 TotalParticles:${o.GlobalTotalParticles} TotalEmitters:${o.GlobalTotalEmitters}
`); this.UpdateNiagaraGlobalWindow()) : (this.csu?.SetUIActive(!1); this.lYa?.SetUIActive(!1))); this.ola || (l = PublicUtil_1.PublicUtil.IsUseTempData() ? "正在使用本地可视化配置" : "<color=yellow>未使用本地可视化配置</color>"; a = KscEnv_1.KscEnv.KscWorld?.Entities_.Num() ?? 0; t = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld()?.BulletEntityMap.Num() ?? 0; r = 0 < a || 0 < t ? `
Ksc:Entity${a},Bullet` + t : "", i.push(` Net:${Net_1.Net.CurrentChannelName} ServerIp:${ModelManager_1.ModelManager.LoginModel.Platform}${e}${r}${this.Eet}  Bullet:${c}
Actor:${n}/${h} (${_}) Load:${LoadModeManager_1.LoadModeManager.GetLoadMode()} Budge:${budgetName[GameBudgetInterfaceController_1.GameBudgetInterfaceController.CurrentGlobalMode]}
` + l)); 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRayTracingSupportedType() && UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.RayTracing.Enable"))
        {
            let e = "";
            t = !1;
            0 < UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Lumen.Reflections.Allow") && (e += " Reflections"; t = !0), 0 < UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Lumen.DiffuseIndirect.Allow") && (t && (e += " /"), e += " GI"; t = !0), 0 < UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.RayTracing.Shadows") && (t && (e += " /"), e += " Shadows"; t = !0), t || (e = "off"), i.push(`
 RayTracing Feature: <color=green>${e}</color>`)
        }
        s = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Streaming.DetailPanel");
        o = UE.StreamableRenderAsset.GetStreamingBudgetInfo();
        0 < s && (0 < o.X || 0 < o.Z) && (a = o.X < o.Y ? "green" : "#ff0000ff"; t = o.Z < o.W ? "green" : "#ff0000ff"; e = 1 < s; r = s < 3 ? 6 : 6 * (s - 1); c = o.X < o.Y ? 0 : r; n = o.Z < o.W ? 0 : r, i.push(`
StreamingPool: `); h = e ? "Require " : ""; _ = e ? "Budget " : "", 0 < o.W ? (0 < o.X && i.push(`<color=${a}><size=+${c}> Texture ${h}${o.X}/${_}${o.Y}, </size></color>`), 0 < o.Z && i.push(`<color=${t}><size=+${n}> Mesh ${h}${o.Z}/${_}${o.W}</size></color>`)) : 0 < o.X && i.push(`<color=${a}><size=+${c}> Texture + Mesh ${h}${o.X}/${_}${o.Y}</size></color>`), e) && (l = UE.StreamableRenderAsset.GetStreamingRenderAssetsInfo(), i.push(`
RenderAssetNum: Texture ${l.X} Mesh ` + l.Y), i.push(`
CurrentTextureMem:${l.Z} RTMem:` + l.W); s = UE.StreamableRenderAsset.GetStreamingPoolInfo(), i.push(`
TextureStreamingPoolSize:${s.X} NonStreaming:` + s.Y), 0 < s.Z && i.push(`
AvailableStreamingVRAM:${s.Z} UsableVRAM:${s.W})`), i.push(`

`));
        this.pet.SetText(i.join(""))
    }
    UpdateNiagaraGlobalWindow()
    {
        let e = "";
        t = !1;
        var i = UE.NiagaraFunctionLibrary.GetGlobalInfo();
        r = i.GlobalTotalActive;
        o = i.GlobalTotalScalability;
        a = i.GlobalTotalParticles;
        i = i.GlobalTotalEmitters;
        let s = 1;
        l = 1;
        n = 1;
        h = 1;
        h = Platform_1.Platform.IsPcPlatform() || Platform_1.Platform.IsHomeConsolePlatform() ? (s = 1e3; l = 1e3; n = 4e3, 600) : (s = 1e3; l = 1e3; n = 4e3, 400), r > s && (e += ` TotalActive超标,当前值是:${r}
`; t = !0), o > l && (e += ` TotalScalability超标,当前值是:${o}
`; t = !0), a > n && (e += ` TotalParticles超标,当前值是:${a}
`; t = !0), i > h && (e += ` TotalEmitters超标,当前值是:${i}
`; t = !0), t ? (e += ` 请联系客户端 wanglingjie
`; this.lYa?.SetUIActive(!0); this.lYa?.SetText(e); 1 === ModelManager_1.ModelManager.GameModeModel?.MapConfig?.PakRule ? this.csu?.SetUIActive(!0) : this.csu?.SetUIActive(!1)) : (this.lYa?.SetUIActive(!1); this.csu?.SetUIActive(!1))
    }
    UpdateEffectState()
    {
        var e = EffectSystem_1.EffectSystem.GetEffectCount();
        t = EffectSystem_1.EffectSystem.GetActiveEffectCount();
        i = EffectSystem_1.EffectSystem.GetEffectLruSize();
        r = EffectSystem_1.EffectSystem.GetEffectLruCapacity();
        o = EffectSystem_1.EffectSystem.GetPlayerEffectLruSize(0);
        a = EffectSystem_1.EffectSystem.GetPlayerEffectLruSize(1);
        s = EffectSystem_1.EffectSystem.GetPlayerEffectLruSize(2);
        l = EffectSystem_1.EffectSystem.GetPlayerEffectLruSize(3);
        this.Eet = `
Effect: ${e}(${t}) Pool:${i}/${r}(${o})(${a})(${s})(${l})`
    }
    oMa()
    {
        if (0 !== this.SH.size)
        {
            var r = Math.floor(this.eMa / this.tMa);
            let e = WARNING_COLOR;
            t = "";
            i = "";
            this.zva.SetUIActive(!1), r < LOW_SCORE_THRESHOLD ? e = LOW_SCORE_COLOR : r < MID_SCORE_THRESHOLD ? (e = MID_SCORE_COLOR; t = "<b>"; i = "</b>") : r < HIGH_SCORE_THRESHOLD ? (e = HIGH_SCORE_COLOR; t = "<size=+6><b>"; i = "</b></size>") : r >= HIGH_SCORE_THRESHOLD && (e = WARNING_COLOR; t = "<size=+18><b>"; i = "</b></size>"; this.zva.SetUIActive(!0); this.zva.SetText(`<size=+28><b><color=red>Warning!!!此处Aoi范围内可Tick实体过多，有性能问题。TickScore:${r}</color></b></size>`));
            this.Zva = `<color=${e}>${t}TickScore:${r}${i}</color>`;
            this.eMa = 0;
            this.tMa = 0
        }
    }
    get rMa()
    {
        let i = 0;
        return ModelManager_1.ModelManager.CreatureModel.GetAllEntities().forEach(e =>
        {
            var t;
            e.Entity.LastTickFrame === Time_1.Time.Frame && (t = (e = e.Entity.GetComponent(0)).GetPbDataId(), e?.GetEntityType() !== Protocol_1.Aki.Protocol.kks.X4S) && e?.GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Vision && 14000169 !== t && (t = e?.GetPbEntityInitData()) && (i += this.nMa(t.BlueprintType))
        }), Math.floor(i)
    }
    nMa(e)
    {
        return e.includes("SimpleNPC") ? SIMPLE_NPC_PERFORMANCE_SCORE : void 0 === (e = this.SH.get(e)) ? 0 : e
    }
    iMa()
    {
        var e = (0, PublicUtil_1.getConfigPath)(ENTITY_SCORE_PATH);
        t = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(t, e); e = (0, puerts_1.$unref)(t))
        {
            t = JSON.parse(e);
            if (t)
            {
                e = t.EntityTypeScore;
                if (e)
                {
                    this.SH.clear();
                    for (const i of e) this.SH.set(i.BlueprintType, Math.floor(10 * i.Score) / 10)
                }
            }
        }
    }
}(exports.PositionPanel = PositionPanel).vJe = Stats_1.Stat.Create("[BattleView]PositionPanelTick");
//# sourceMappingURL=PositionPanel.js.map
