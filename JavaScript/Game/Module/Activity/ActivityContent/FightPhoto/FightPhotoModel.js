"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
class FightPhotoModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.sx0 = void 0;
        this.mFi = [];
        this.ax0 = void 0;
        this.hx0 = !1;
        this.lx0 = new Map;
        this._x0 = new Map;
        this.fOd = ["Bip001Head", "Bip001Spine2", "Bip001LFoot", "Bip001RFoot"];
        this.eIv = {
            FilterIds: new Set,
            FrameIds: new Set
        }
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return this.sx0 = void 0;
        this.mFi = [];
        this.ax0 = void 0;
        this.hx0 = !1;
        this.lx0.clear();
        this._x0.clear(), !0
    }
    RefreshTabList()
    {
        void 0 === this.ax0 && (r = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoTabConfig() ?? []; this.ax0 = [...r].sort((e, r) => e.SortId - r.SortId).map(e => e.Id));
        let e = this.ax0;
        var r = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        r && !r.IsFinished || (e = e.filter(e => 1 !== e));
        this.mFi = e;
        this.hx0 && e.includes(1) ? (this.sx0 = 1; this.hx0 = !1) : void 0 !== this.sx0 && e.includes(this.sx0) || (this.sx0 = e[0])
    }
    InitDefaultSetupOption()
    {
        this.lx0.clear();
        this._x0.clear();
        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoSetupConfig();
        if (e)
        {
            var r = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FightPhotographSetupOption) ?? new Map;
            for (const t of e)
            {
                let e = 0;
                e = t.IsLocalStorage && r.has(t.Id) ? r.get(t.Id) : 1 === t.UiType ? t.DefaultDropDownIndex : t.ValueRange[2];
                this.lx0.set(t.Id, e)
            }
            e = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoFrameStyleConfig();
            e && 0 < e.length && this._x0.set(1, e[0].Id)
        }
    }
    ApplyAllOptionsToCamera()
    {
        for (var [e, r] of this.lx0) ControllerHolder_1.ControllerHolder.PhotographController.SetFightPhotographSetupOption(e, r, !0);
        for (var [t, o] of this._x0) ControllerHolder_1.ControllerHolder.PhotographController.SetFightPhotographExtraOption(t, o, !0)
    }
    ux0(e, r)
    {
        const o = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(e)?.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
        if (o)
        {
            const i = Global_1.Global.CharacterController;
            var t = e =>
            {
                var r;
                e = o.D_GetSocketLocation(new UE.FName(e));
                t = (0, puerts_1.$ref)(void 0);
                return !!UE.GameplayStatics.D_ProjectWorldToScreen(i, e, t) && (e = (0, puerts_1.$unref)(t); t = (0, puerts_1.$ref)(0); r = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController?.GetViewportSize(t, r), 0 < e.X) && e.X < (0, puerts_1.$unref)(t) && 0 < e.Y && e.Y < (0, puerts_1.$unref)(r)
            };
            if (0 === r) return e = t("Bip001Head");
            r = t("Bip001Spine2"), !(!e || !r) && (e = t("Bip001LFoot"); r = t("Bip001RFoot"), e || r);
            for (const a of this.fOd)
                if (t(a)) return !0
        }
        return !1
    }
    CheckIsTargetRole(r)
    {
        if (!r) return !1;
        if (0 !== r.Type) return !0;
        {
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            if (!t) return !1;
            var t = t.GetComponent(0);
            if (!t) return !1;
            let e = t.GetRoleId();
            return e > RoleDefine_1.ROBOT_DATA_MIN_ID && (t = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e); e = t.ParentId);
            e === r.RoleId
        }
    }
    CheckRoleInCamera(e)
    {
        var r = e?.Target;
        if (!r) return !1;
        if (0 === r.Type)
        {
            if (!this.CheckIsTargetRole(r)) return !1;
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            if (!t) return !1;
            if (!this.ux0(t, r.OnCameraCheckType)) return !1
        }
        t = e.SubTargets;
        if (t && 0 !== t.length)
        {
            var o = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities();
            for (const a of t)
                if ("SpecificRole" === a.Type)
                {
                    const n = a.RoleId;
                    var i = o.find(e =>
                    {
                        var e = e.Entity?.GetComponent(0);
                        if (!e) return !1;
                        let r = e.GetRoleId();
                        return r > RoleDefine_1.ROBOT_DATA_MIN_ID && (e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(r); r = e.ParentId);
                        r === n
                    });
                    if (!i || !this.ux0(i, a.OnCameraCheckType)) return !1
                }
            else if (!o.some(e => this.ux0(e, a.OnCameraCheckType))) return !1
        }
        return !0
    }
    CheckPhotographCondition(e)
    {
        var r = e?.Target;
        if (!r) return !1;
        if (0 === r.Type)
        {
            if (!this.CheckIsTargetRole(r)) return !1;
            if (!ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(r.CommonCondition, void 0)) return !1
        }
        r = e.SubTargets;
        if (r && 0 !== r.length)
        {
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities();
            for (const l of r)
                if ("SpecificRole" === l.Type)
                {
                    const s = l.RoleId;
                    var o = t.find(e =>
                    {
                        var e = e.Entity?.GetComponent(0);
                        if (!e) return !1;
                        let r = e.GetRoleId();
                        return r > RoleDefine_1.ROBOT_DATA_MIN_ID && (e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(r); r = e.ParentId);
                        r === s
                    });
                    if (!o) return !1;
                    var o = LevelGeneralContextDefine_1.EntityContext.Create(o.Id);
                    i = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(l.Condition, void 0, o);
                    if (o.Release(), !i) return !1
                }
            else
            {
                let e = !1;
                for (const h of t)
                {
                    var a = LevelGeneralContextDefine_1.EntityContext.Create(h.Id);
                    n = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(l.Condition, void 0, a);
                    if (a.Release(), n)
                    {
                        e = !0;
                        break
                    }
                }
                if (!e) return !1
            }
        }
        return !0
    }
    CheckCameraCondition(e)
    {
        return ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e?.Condition, void 0)
    }
    ParseCameraConditionRecommend(e)
    {
        var r = new Set;
        t = new Set;
        e = e?.Condition.Conditions;
        if (e)
            for (const o of e)
                if ("CheckPhotographCameraParam" === o.Type)
                    for (const i of o.CameraParam) 0 === i.Type ? r.add(i.TemplateId) : 1 === i.Type && t.add(i.AspectRatioTypeId);
        this.eIv = {
            FilterIds: r,
            FrameIds: t
        }
    }
    GetCameraConditionRecommend()
    {
        return this.eIv
    }
    get IsNewTaskCreated()
    {
        return this.hx0
    }
    set IsNewTaskCreated(e)
    {
        this.hx0 = e
    }
    GetFightPhotoSetupOption(e)
    {
        return this.lx0.get(e)
    }
    SetFightPhotoSetupOption(e, r)
    {
        this.lx0.set(e, r)
    }
    GetFightPhotoExtraOption(e)
    {
        return this._x0.get(e)
    }
    SetFightPhotoExtraOption(e, r)
    {
        this._x0.set(e, r)
    }
    CalcFrameRect(e, r)
    {
        var t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        o = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World);
        i = t.X / o;
        t = t.Y / o;
        let a = 0;
        n = 0;
        return 1 < e ? (a = i * r; n = a / e) : (n = t * r; a = n * e),
        {
            WidthPixel: a,
            HeightPixel: n,
            WidthRatio: a / i,
            HeightRatio: n / t
        }
    }
    get SelectedTab()
    {
        return this.sx0 ?? this.mFi[0]
    }
    set SelectedTab(e)
    {
        this.sx0 = e
    }
    SetTabList(e)
    {
        this.mFi = e
    }
    GetTabList()
    {
        return this.mFi
    }
}
exports.FightPhotoModel = FightPhotoModel;
//# sourceMappingURL=FightPhotoModel.js.map
