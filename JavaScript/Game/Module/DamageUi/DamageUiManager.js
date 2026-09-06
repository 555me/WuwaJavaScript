"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DamageUiManager = exports.DamageInfo = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
Time_1 = require("../../../Core/Common/Time");
Queue_1 = require("../../../Core/Container/Queue");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../Common/TimeUtil");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiLayer_1 = require("../../Ui/UiLayer");
BattleUiDefine_1 = require("../BattleUi/BattleUiDefine");
LguiUtil_1 = require("../Util/LguiUtil");
DamageNumFormatRuleDefine_1 = require("./DamageNumFormatRule/DamageNumFormatRuleDefine");
DamageUiDefine_1 = require("./DamageUiDefine");
DamageViewData_1 = require("./DamageViewData");
DamageView_1 = require("./View/DamageView");
PRELOAD_DAMAGE_VIEW_COUNT = 21;
MAX_DAMAGE_PER_FRAME = 1;
class DamageInfo
{
    constructor()
    {
        this.Damage = 0;
        this.ElementId = 0;
        this.DamagePosition = void 0;
        this.BaseLocation = Vector_1.Vector.Create(0, 0, 0);
        this.IsOwnPlayer = !1;
        this.IsCritical = !1;
        this.IsCure = !1;
        this.DamageTextId = 0;
        this.DamageText = "";
        this.DamageTextAreaId = 0;
        this.EntityId = 0;
        this.EnableOptimization = !1;
        this.Valid = !1
    }
}
exports.DamageInfo = DamageInfo;
class DamageUiManager
{
    static Initialize()
    {
        this.MinDamageOffsetScale = CommonParamById_1.configCommonParamById.GetIntConfig("MinDamageOffsetScale") / 100;
        this.MaxDamageOffsetScale = CommonParamById_1.configCommonParamById.GetIntConfig("MaxDamageOffsetScale") / 100;
        this.MinDamageOffsetDistance = CommonParamById_1.configCommonParamById.GetIntConfig("MinDamageOffsetDistance");
        this.MaxDamageOffsetDistance = CommonParamById_1.configCommonParamById.GetIntConfig("MaxDamageOffsetDistance");
        this.DamagePositionCache = Vector_1.Vector.Create();
        this.k2t = ConfigManager_1.ConfigManager.DamageUiConfig.GetAllDamageTextConfig();
        for (const a of ConfigManager_1.ConfigManager.DamageUiConfig.GetAllDamageTextArea()) this.SOm.set(a.Id, a);
        this.InitializeDamageViewData()
    }
    static InitializeDamageViewData()
    {
        for (const i of this.k2t)
        {
            var a;
            e = new DamageViewData_1.DamageViewData;
            e.Initialize(i);
            this.F2t.set(i.Id, e), StringUtils_1.StringUtils.IsEmpty(e.CriticalNiagaraPath) || (void 0 === (a = this.rXd.get(e.CriticalNiagaraPath)) ? (e.CriticalNiagaraId = this.oXd; this.rXd.set(e.CriticalNiagaraPath, e.CriticalNiagaraId); this.oXd++) : e.CriticalNiagaraId = a)
        }
    }
    static ClearDamageViewData()
    {
        this.F2t.clear()
    }
    static GetDamageViewData(a)
    {
        return this.F2t.get(a)
    }
    static PreloadDamageView()
    {
        for (let a = this.V2t.length; a < PRELOAD_DAMAGE_VIEW_COUNT; a++)
        {
            var e = new DamageView_1.DamageView;
            e.Init();
            this.TotalDamageViewNum++;
            this.V2t.push(e)
        }
    }
    static ApplyDamage(e, i, t, r, s, g; n = -1; o = ""; m = 0)
    {
        if (DamageUiManager.H2t && r.Active && !(n < 0 || 1 === n && g && 0 === e))
        {
            var D = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            if (D)
            {
                var h = D.Id === r.Id;
                if (this.EnableOptimization || 2 === n)
                {
                    if (this.nXd)
                    {
                        var _ = Math.floor(Math.abs(e));
                        U = DamageUiManager.Q2t(i, g, e, n);
                        let a = o;
                        StringUtils_1.StringUtils.IsEmpty(o) || (l = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(o); a = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(l) ?? " ");
                        var l = new UE.DamageInfo;
                        return l.Damage = _;
                        l.DamageConfigId = U;
                        l.DamagePosition = t;
                        l.bOwnPlayer = h;
                        l.bCrit = s;
                        l.bCure = g;
                        l.DamageText = a;
                        l.ExpiredTime = 0, void this.nXd.AddDamageInfo(l)
                    }
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "产生性能伤害飘字时，缺少ueDamageUiManager")
                }
                let a = void 0;
                (a = 0 < this.j2t.length ? this.j2t.pop() : new DamageInfo).Damage = e;
                a.ElementId = i;
                a.DamagePosition = t;
                a.IsOwnPlayer = h;
                a.IsCritical = s;
                a.IsCure = g;
                a.DamageTextId = n;
                a.DamageText = o;
                a.DamageTextAreaId = m;
                a.EntityId = r.Id;
                a.EnableOptimization = !1;
                a.Valid = !0, h && ((_ = D.Entity.GetComponent(3).ActorLocationProxy) ? a.BaseLocation.FromUeVector(_) : a.BaseLocation.Reset());
                this.W2t.Push(a)
            }
        }
    }
    static K2t(e, i)
    {
        if (DamageUiManager.H2t)
        {
            var t = Math.floor(Math.abs(e.Damage));
            a = DamageUiManager.Q2t(e.ElementId, e.IsCure, e.Damage, e.DamageTextId);
            if (a < 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "[DamageText]产生伤害飘字时，伤害飘字Id无效", ["textId", a], ["elementId", e.ElementId], ["bCure", e.IsCure], ["damageTextId", e.DamageTextId]);
            else
            {
                this.DamagePositionCache.DeepCopy(e.DamagePosition);
                var r = this.GetDamageViewData(a);
                if (r)
                {
                    if (this.ProjectWorldLocationToScreenPosition(e.DamagePosition))
                    {
                        let a = void 0;
                        0 < this.V2t.length ? a = this.V2t.pop() : ((a = new DamageView_1.DamageView).Init(); this.TotalDamageViewNum++);
                        this.$2t.add(a), a.InitializeData(t; this.DamagePositionCache, e.BaseLocation, r, e.IsCritical, e.IsCure, e.IsOwnPlayer, e.DamageText, e.DamageTextAreaId, i)
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "找不到对应的伤害飘字配置", ["伤害飘字Id", a])
            }
        }
    }
    static Tick(a)
    {
        var e = a * Time_1.Time.InverseSelfCenteredTimeDilation;
        if (this.YFa)
        {
            var i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
            if (i?.Valid)
            {
                var t = i.Entity?.GetComponent(197)?.CurrentTimeScale ?? 1;
                for (const n of DamageUiManager.$2t) n.SetTimeScale(t)
            }
        }
        DamageUiManager.Z81.Start();
        for (const o of DamageUiManager.$2t) o.Tick(e);
        DamageUiManager.Z81.Stop();
        for (let a = 0; a < MAX_DAMAGE_PER_FRAME && !this.W2t.Empty; a++)
        {
            var r = this.W2t.Pop();
            if (r.Valid)
                if (ModelManager_1.ModelManager.CharacterModel.IsValid(r.EntityId)) this.K2t(r);
                else
                {
                    var s = [];
                    for (let a = 0; a < this.W2t.Size; a++)
                    {
                        var g = this.W2t.Get(a);
                        g.EntityId === r.EntityId && (s.push(g); g.Valid = !1)
                    }
                    this.K2t(r, s)
                }
            else a--;
            this.j2t.push(r)
        }
        this.UeDamageUiManager && (i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation; this.UeDamageUiManager.Update(a * TimeUtil_1.TimeUtil.Millisecond, i.ToUeVector(), Global_1.Global.CharacterController))
    }
    static Q2t(a, e, i; t = -1)
    {
        let r = -1;
        return r = t && -1 !== t && 2 !== t ? t : 0 === i ? BattleUiDefine_1.IMMUNITY_DAMAGE_TEXT_ID : 0 < a ? a : e ? BattleUiDefine_1.CURE_DAMAGE_TEXT : BattleUiDefine_1.ATK_DAMAGE_TEXT
    }
    static ProjectWorldLocationToScreenPosition(a)
    {
        var e = Global_1.Global.CharacterController;
        if (UE.GameplayStatics.D_ProjectWorldToScreen(e, a; this.Y2t, !1))
        {
            e = (0, puerts_1.$unref)(this.Y2t);
            if (e)
            {
                var a = e.X;
                i = e.Y;
                if (!isNaN(a) && !isNaN(i) && isFinite(a) && isFinite(i)) return e
            }
        }
    }
    static ScreenPositionToLguiPosition(a)
    {
        return UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(a)
    }
    static ConvertUiItemToLguiPosition(a)
    {
        a = a.GetLGUISpaceCenterAbsolutePosition();
        return new UE.Vector2D(a.X, a.Y)
    }
    static RemoveDamageView(a)
    {
        this.$2t.has(a) && (a.ClearData(); this.$2t.delete(a); this.V2t.push(a))
    }
    static OnEditorPlatformChanged()
    {
        for (const a of DamageUiManager.$2t) a.RefreshFontSize();
        for (const e of DamageUiManager.V2t) e.RefreshFontSize()
    }
    static SetDamageTimeScaleEnable(a)
    {
        if (this.YFa = a, !this.YFa)
            for (const e of DamageUiManager.$2t) e.SetTimeScale(1)
    }
    static SetDamageViewVisible(a)
    {
        this.H2t = a;
        this.nXd && (this.nXd.bDamageViewVisible = this.H2t, a || this.nXd.ClearDamageInfo())
    }
    static GetDamageViewVisible()
    {
        return this.H2t
    }
    static PlayDamageNumBatch(a, e, i; t = 0)
    {}
    static UpdateDamageLocation(a, e; i = 0)
    {}
    static EnableDamageViewOptimization()
    {
        var a = this.jVu++;
        return this.HVu.add(a);
        this.EnableOptimization = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "开启伤害飘字优化", ["id", a]), a
    }
    static DisableDamageViewOptimization(a)
    {
        this.HVu.delete(a);
        var e = 0 < this.HVu.size;
        this.EnableOptimization = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "关闭伤害飘字优化", ["id", a], ["优化是否仍然开启", e])
    }
    static GetDamageTextAreaById(a)
    {
        return this.SOm.get(a)
    }
    static OnLeaveLevel()
    {
        for (const a of DamageUiManager.$2t) a.ClearData(), a.Destroy();
        DamageUiManager.$2t.clear();
        for (const e of DamageUiManager.V2t) e.Destroy();
        DamageUiManager.V2t.length = 0;
        DamageUiManager.TotalDamageViewNum = 0, DamageUiManager.W2t.Clear();
        DamageUiManager.j2t.length = 0;
        this.sXd.length = 0;
        this.oXd = 0
    }
    static Clear()
    {
        this.HVu.clear();
        this.EnableOptimization = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "清理时关闭伤害飘字优化")
    }
    static InitUeDamageUiManager(a)
    {
        this.Bem && a.InitDamageConfig(this.Bem), a.InitAllRes(this.flM(); this.aXd; this.hXd; this.HideDamageCritEffect ? 1 : 20, Info_1.Info.IsMobilePlatform());
        for (const t of this.k2t)
        {
            var e, i;
            t.UseForOptimization && (e = t.Id; e = this.F2t.get(e)) && ((i = new UE.DamageViewData).ConfigId = e.ConfigId; i.MinRandomOffsetX = e.MinRandomOffsetX; i.MinRandomOffsetY = e.MinRandomOffsetY; i.MaxRandomOffsetX = e.MaxRandomOffsetX; i.MaxRandomOffsetY = e.MaxRandomOffsetY; i.TextColor = e.TextColor; i.CritTextColor = e.CriticalTextColor; i.OutlineColor = e.StrokeColor; i.CritOutlineColor = e.CriticalStrokeColor; i.CritNiagaraType = this.HideDamageCritEffect ? -1 : e.CriticalNiagaraId; i.OwnDamageAnimType = this.LFt.get(e.DamageTextConfig.OwnDamageSequence) ?? 0; i.OwnCritDamageAnimType = this.LFt.get(e.DamageTextConfig.OwnCriticalDamageSequence) ?? 0; i.MonsterDamageAnimType = this.LFt.get(e.DamageTextConfig.MonsterDamageSequence) ?? 0; i.MonsterCritDamageAnimType = this.LFt.get(e.DamageTextConfig.MonsterCriticalDamageSequence) ?? 0; i.TextDamageAnimType = this.LFt.get(e.DamageTextConfig.DamageTextSequence) ?? 0; i.IconPath = e.DamageTextConfig.Icon; i.IconScale = e.DamageTextConfig.IconScale, a.AddDamageViewData(i))
        }
        for (const r of this.sXd) a.AddCritNiagara(r);
        a.bDamageViewVisible = this.H2t
    }
    static async PreloadAsync()
    {
        var a, e;
        i = [];
        for ([a, e] of this.rXd) i.push(this._Xd(a, e));
        i.push(this.uXd()), i.push(this.cXd()), await Promise.all(i)
    }
    static async _Xd(e, i)
    {
        const t = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.NiagaraSystem; a =>
        {
            a ? this.sXd[i] = a : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "LoadCriticalNiagara失败", ["path", e]);
            t.SetResult()
        }), t.Promise
    }
    static async uXd()
    {
        this.aXd = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(this.qYC(), UiLayer_1.UiLayer.GetBattleViewUnit(0), GlobalData_1.GlobalData.World, 100, "Ui.DamageUi")
    }
    static async cXd()
    {
        this.hXd = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(this.GYC(), UiLayer_1.UiLayer.GetBattleViewUnit(0), GlobalData_1.GlobalData.World, 100, "Ui.HeadStateUi")
    }
    static qYC()
    {
        var a = this.OYC();
        return a ? DamageUiDefine_1.inst2DamageDynamicBatch.get(a) ?? DamageUiDefine_1.DEFAULT_DAMAGE_DYNAMIC_BATCH : DamageUiDefine_1.DEFAULT_DAMAGE_DYNAMIC_BATCH
    }
    static GYC()
    {
        var a = this.OYC();
        return a ? DamageUiDefine_1.inst2DamageView.get(a) ?? DamageUiDefine_1.DEFAULT_DAMAGE_VIEW : DamageUiDefine_1.DEFAULT_DAMAGE_VIEW
    }
    static flM()
    {
        let a = DamageUiDefine_1.DefaultDamageParent;
        var e = this.OYC();
        e = (void 0 !== e && void 0 !== (e = DamageUiDefine_1.inst2DamageParent.get(e)) && (a = e), UiLayer_1.UiLayer.GetLayerUnit(a.Layer, a.Index));
        return e ?? UiLayer_1.UiLayer.GetBattleViewUnit(0)
    }
    static OYC()
    {
        var a = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        a = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(a);
        if (a) return a.InstSubType
    }
    static FormatDamageNumber(a)
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        if (0 === e) return a.toString();
        if (e === this.onC) return this.OYg?.FormatNumber(a) ?? a.toString();
        this.onC = e;
        this.OYg = void 0;
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(e);
        return e && (e = e.InstSubType; e = DamageNumFormatRuleDefine_1.damageNumFormatRuleMap.get(e)) ? (this.OYg = e).FormatNumber(a) : a.toString()
    }
    static get UeDamageUiManager()
    {
        return this.nXd
    }
    static StartUeDamageUiManager()
    {
        this.nXd || (this.nXd = UE.DamageUiManager.CreateInstance(GlobalData_1.GlobalData.World), DamageUiManager.InitUeDamageUiManager(this.nXd))
    }
    static StopUeDamageUiManager()
    {
        this.nXd && (UE.DamageUiManager.DestroyInstance(); this.nXd = void 0);
        this.Bem = void 0;
        this.HideDamageCritEffect = !1;
        this.aXd = void 0;
        this.hXd = void 0
    }
    static SetUeDamageConfig(a; e = !1)
    {
        this.UeDamageUiManager ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "UeDamageUiManager已经初始化过，此时再设置DamageConfig不会生效") : (this.Bem = a; this.HideDamageCritEffect = e)
    }
    static UpdateKscWorld()
    {
        this.UeDamageUiManager?.UpdateKscWorld()
    }
}(exports.DamageUiManager = DamageUiManager).W2t = new Queue_1.Queue;
DamageUiManager.j2t = [];
DamageUiManager.TotalDamageViewNum = 0, DamageUiManager.$2t = new Set;
DamageUiManager.V2t = new Array;
DamageUiManager.F2t = new Map;
DamageUiManager.H2t = !0;
DamageUiManager.MinDamageOffsetScale = 0;
DamageUiManager.MaxDamageOffsetScale = 0;
DamageUiManager.MinDamageOffsetDistance = 0;
DamageUiManager.MaxDamageOffsetDistance = 0;
DamageUiManager.DamagePositionCache = void 0;
DamageUiManager.k2t = void 0;
DamageUiManager.SOm = new Map;
DamageUiManager.Y2t = (0, puerts_1.$ref)(void 0);
DamageUiManager.YFa = !1;
DamageUiManager.EnableOptimization = !1;
DamageUiManager.jVu = 0;
DamageUiManager.HVu = new Set;
DamageUiManager.rXd = new Map;
DamageUiManager.sXd = [];
DamageUiManager.oXd = 0;
DamageUiManager.aXd = void 0;
DamageUiManager.hXd = void 0;
DamageUiManager.LFt = new Map([["", 0], ["Ani_OwnDamageSequence", 1], ["Ani_OwnCriticalDamageSequence", 2], ["Ani_MonsterDamageSequence", 3], ["Ani_MonsterCriticalDamageSequence", 4], ["Ani_BuffSequence", 5], ["Ani_SpecialDamage", 6], ["Ani_SpecialCriticalDamage", 7], ["Ani_SpecialPathDamage", 8]]);
DamageUiManager.Z81 = Stats_1.Stat.Create("DamageUiManager.TickStat1");
DamageUiManager.onC = 0;
DamageUiManager.OYg = void 0;
DamageUiManager.nXd = void 0;
DamageUiManager.Bem = void 0;
DamageUiManager.HideDamageCritEffect = !1;
//# sourceMappingURL=DamageUiManager.js.map
