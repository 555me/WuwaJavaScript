"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkinRootViewModel = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
UiCameraInputComponent_1 = require("../Common/UiCamera/UiCameraInputComponent");
RoleOrnamentDefine_1 = require("../Ornament/RoleOrnamentDefine");
UiModelUtil_1 = require("../UiModel/UiModelUtil");
SkinViewModelBase_1 = require("./SkinViewModelBase");
CalabashSkinDefine_1 = require("./Tab/Calabash/CalabashSkinDefine");
class SkinRootViewModel extends SkinViewModelBase_1.ViewModelBase
{

    constructor()
    {

        super();
        this.O9m = void 0;
        this.Til = 0;
        this.JGi = 0;
        this.G9m = void 0;
        this.F9m = !1;
        this.N9m = new Map([["RoleSkinTabView", 146], ["CalabashSkinTabView", CalabashSkinDefine_1.CALABASH_SKIN_HELP_ID], ["RoleOrnamentTabView", RoleOrnamentDefine_1.ORANMENT_HELP_ID]]);
        this.TsUiSceneRoleActor = void 0;
        this.qk1 = new UiCameraInputComponent_1.UiCameraInputComponent;
        this.RFC = void 0;
        this.m3c = !1;
        this.DataMap.set(0, void 0);
        this.DataMap.set(1, !0);
        this.DataMap.set(2, !0);
        this.DataMap.set(3, !0);
        this.DataMap.set(4, void 0);
        this.DataMap.set(5, void 0)
    }
    get ViewData()
    {

        return this.O9m
    }
    get RoleId()
    {

        return this.JGi
    }
    get WeaponIncId()
    {

        return this.Til
    }
    get NeedLoadRole()
    {

        return this.F9m
    }
    SetCurSelectTabViewName(e, t)
    {

        this.SetData(0, e, t)
    }
    GetCurSelectTabViewName()
    {

        return this.GetData(0)
    }
    SetRootUiVisible(e, t)
    {

        this.SetData(1, e, t)
    }
    GetRootUiVisible()
    {

        return this.GetData(1)
    }
    SetMoveGamepadKeyTipActive(e, t)
    {

        this.SetData(2, e, t)
    }
    GetMoveGamepadKeyTipActive()
    {

        return this.GetData(2)
    }
    SetSelectTabViewName(e, t)
    {

        this.SetData(5, e, t)
    }
    GetSelectTabViewName()
    {

        return this.GetData(5)
    }
    SetModelState(e, t)
    {

        this.GetModelState() !== e && this.SetData(4, e, t)
    }
    GetModelState()
    {

        return this.GetData(4)
    }
    NotifyGamePadKeyTipRefresh()
    {

        this.SetData(3, !0)
    }
    Init(e)
    {

        this.O9m = e;
        this.JGi = e.RoleId;
        this.Til = e.WeaponId;
        this.F9m = e.NeedLoadRole;
        this.SetCurSelectTabViewName(e.TabViewName, !0), void 0 === e.OrnamentSkinId && void 0 === e.OrnamentId || this.SetTabViewParam(
        {

            SkinId: e.OrnamentSkinId,
            OrnamentId: e.OrnamentId
        })
    }
    SetGetDragItemFunc(e)
    {

        this.G9m = e
    }
    GetDragItem()
    {

        return this.G9m?.()
    }
    get IsMainRole()
    {

        return ModelManager_1.ModelManager.RoleModel.IsMainRole(this.JGi)
    }
    IsShowHelpBtn(e)
    {

        return this.N9m.has(e)
    }
    GetHelpId(e)
    {

        return this.N9m.get(e)
    }
    GetSkinSkipDataList(e, t)
    {

        var i = [];
        for (const n of t)
        {

            var a = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(n);
            a && (a = {

                Id: n,
                ConfigId: e,
                Type: a?.Type,
                Text: a.Description,
                SortIndex: a.SortIndex
            }, i.push(a))
        }
        return i.sort((e, t) =>
        {

            var i = e.SortIndex;
            a = t.SortIndex;
            return i === a ? t.Id - e.Id : a - i
        }), i
    }
    SetCaptionItemActive(e)
    {

        e ? this.SetRootUiVisible(!0) : this.SetRootUiVisible(!1)
    }
    GetTabRedDotName(e)
    {

        return "FlySkinTabView" === e ? "FlySkinTab" : "CalabashSkinTabView" === e ? "HuluSkinTab" : "RoleOrnamentTabView" === e ? "RoleOrnamentTab" : void 0
    }
    GetTabRedDotUid(e)
    {

        if ("RoleOrnamentTabView" === e) return this.RoleId
    }
    SetTabViewParam(e)
    {

        this.RFC = e
    }
    GetTabViewParam()
    {

        var e = this.RFC;
        return this.RFC = void 0, e
    }
    TryShowRoleSystemRoleActor()
    {

        var e;
        this.TsUiSceneRoleActor && (e = this.TsUiSceneRoleActor.Model) && UiModelUtil_1.UiModelUtil.SetVisible(e, !0)
    }
    StartCameraInput(e, t; i = !1)
    {

        this.m3c ? (this.qk1.TryDeActivate(); this.qk1.UpdateData(e), void 0 !== t && (this.qk1.CanCameraInput = t); this.qk1.TryActivate()) : (this.m3c = !0; this.qk1.InitData(e), void 0 !== t && (this.qk1.CanCameraInput = t); this.qk1.Start(), i ? this.qk1.Activate() : this.qk1.TryActivate())
    }
    EndCameraInput()
    {

        this.m3c && (this.m3c = !1; this.qk1.End())
    }
    SetCameraInputCanInput(e)
    {

        this.qk1.CanCameraInput = e
    }
}
exports.SkinRootViewModel = SkinRootViewModel;
//# sourceMappingURL=SkinRootViewModel.js.map
