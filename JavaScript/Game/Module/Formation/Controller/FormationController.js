"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationController = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../../Ui/UiManager");
CommonInputViewController_1 = require("../../Common/InputView/Controller/CommonInputViewController");
FormationDefine_1 = require("../FormationDefine");
FormationEventBridge_1 = require("./FormationEventBridge");
FormationNetHandler_1 = require("./FormationNetHandler");
FormationValidators_1 = require("./FormationValidators");
DEFAULT_USE_FORMATION_3D_VIEW = !1;
class FormationController extends UiControllerBase_1.UiControllerBase
{
    static OnClear()
    {
        return this.OnE(), ModelManager_1.ModelManager.BattleTeamModel.ResetAllSlots(), !0
    }
    static OnAddEvents()
    {
        FormationEventBridge_1.FormationEventBridge.RegisterAll()
    }
    static OnRemoveEvents()
    {
        FormationEventBridge_1.FormationEventBridge.UnregisterAll()
    }
    static OnRegisterNetEvent()
    {
        FormationNetHandler_1.FormationNetHandler.RegisterNetEvent()
    }
    static OnUnRegisterNetEvent()
    {
        FormationNetHandler_1.FormationNetHandler.UnregisterNetEvent()
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("Formation2DView", FormationController.CanOpenView, FormationController.name), UiManager_1.UiManager.AddOpenViewCheckFunction("Formation3DView", FormationController.CanOpenView, FormationController.name)
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("Formation2DView", FormationController.CanOpenView), UiManager_1.UiManager.RemoveOpenViewCheckFunction("Formation3DView", FormationController.CanOpenView)
    }
    static OpenBattleTeamView(e; o = !1; r = !0; t = !1; a = void 0)
    {
        var i = ModelManager_1.ModelManager.BattleTeamModel;
        let n = a;
        o || (i.NeedEntrance = r), void 0 === n && (n = ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole(e));
        a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        a ? (i.Context.SetInstanceDungeonId(e), i.Context.IsMultiInstanceDungeon && ModelManager_1.ModelManager.InstanceDungeonModel.MatchingPlayerCount() <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "打开战前编队时，数据已经被清理，操作中止"), i.Context.SetInstanceDungeonId(void 0)) : this.umy(a.InstSubType, t, n)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam]找不到副本数据，不能打开战前编队")
    }
    static umy(e, o, r)
    {
        o = {
            IsHideTitle: o,
            CanUseSpecialTrailRole: r
        };
        UiManager_1.UiManager.OpenView("BattleTeam2DView", o)
    }
    static CloseBattleTeamView()
    {
        ModelManager_1.ModelManager.BattleTeamModel.ResetAllSlots(), UiManager_1.UiManager.CloseView("BattleTeam2DView"), UiManager_1.UiManager.IsViewShow("BattleTeam2DView") && UiManager_1.UiManager.CloseView("BattleTeam2DView")
    }
    static ExitBattleTeam(e = !0)
    {
        var o = ModelManager_1.ModelManager.BattleTeamModel;
        o.Context.IsMultiInstanceDungeon && e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam]离开{DungeonId} 副本的战前编队", ["{DungeonId}", o.Context.InstanceDungeonId]), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveMatchTeamRequest()), o.Context.SetInstanceDungeonId(void 0);
        o.SetLeaderPlayerId(void 0), UiManager_1.UiManager.IsViewShow("ChatView") ? UiManager_1.UiManager.CloseView("ChatView", () =>
        {
            this.CloseBattleTeamView()
        }) : UiManager_1.UiManager.IsViewShow("TeamRoleSelectView") ? UiManager_1.UiManager.CloseView("TeamRoleSelectView", () =>
        {
            this.CloseBattleTeamView()
        }) : this.CloseBattleTeamView()
    }
    static SetBattleTeam(e)
    {
        ModelManager_1.ModelManager.BattleTeamModel.ApplyRoleIdList(e, !0)
    }
    static RefreshMainRoleInfo()
    {
        ModelManager_1.ModelManager.BattleTeamModel.ChangeMainRoleData(), ModelManager_1.ModelManager.FormationModel.ChangeEditedMainRole()
    }
    static PreloadFormationUi()
    {
        if (this.GetUseFormation3DView())
        {
            var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiView_TeamB");
            if (e && (this.qnE !== e || !this.FnE?.IsValid() && this.NnE === ResourceSystem_1.ResourceSystem.InvalidId))
            {
                this.OnE();
                this.qnE = e;
                let o = !1;
                e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PrefabAsset; e =>
                {
                    o = !0;
                    this.NnE = ResourceSystem_1.ResourceSystem.InvalidId;
                    this.FnE = e
                }, 101, "Ui.FormationUi");
                o || (this.NnE = e)
            }
        }
        else this.OnE()
    }
    static OnE()
    {
        this.NnE !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.NnE); this.NnE = ResourceSystem_1.ResourceSystem.InvalidId);
        this.FnE = void 0;
        this.qnE = ""
    }
    static GetUseFormation3DView()
    {
        return !Info_1.Info.IsLowMemoryDevice && (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.UseFormation3DView, DEFAULT_USE_FORMATION_3D_VIEW) ?? DEFAULT_USE_FORMATION_3D_VIEW)
    }
    static SetUseFormation3DView(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.UseFormation3DView, e)
    }
    static TakeFormationViewOpenStartTimeMs()
    {
        var e = FormationController.WoE;
        return FormationController.WoE = void 0, e
    }
    static OpenRenameFormationInputView(o, r)
    {
        var e = ModelManager_1.ModelManager.FormationModel.GetFormationData(o)?.Name ?? "";
        t = StringUtils_1.StringUtils.IsEmpty(e) ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(FormationDefine_1.FORMATION_DEFAULT_NAME_TEXT_KEY) ?? "" : e;
        CommonInputViewController_1.CommonInputViewController.OpenRenameFormationInputView(async e =>
        {
            e = await FormationNetHandler_1.FormationNetHandler.RenameFormationRequest(o, e);
            return e === Protocol_1.Aki.Protocol.Q4n.KRs && r?.(), e
        }, e, t)
    }
}(exports.FormationController = FormationController).WoE = void 0;
FormationController.FnE = void 0;
FormationController.qnE = "";
FormationController.NnE = ResourceSystem_1.ResourceSystem.InvalidId;
FormationController.CanOpenView = e =>
{
    var o;
    return !(!UiManager_1.UiManager.IsViewOpen("Formation2DView") && !UiManager_1.UiManager.IsViewOpen("Formation3DView") && 0 !== (o = FormationValidators_1.canOpenFormationViewChain.Run()) && ((0, FormationValidators_1.applyOpenViewBlockReason)(o), 1))
};
FormationController.OpenFormationView = (e = void 0; r = void 0) =>
{
    var o = FormationController.GetUseFormation3DView() ? "Formation3DView" : "Formation2DView";
    const t = Date.now();
    UiManager_1.UiManager.IsViewOpen(o) || (FormationController.WoE = t), UiManager_1.UiManager.OpenView(o, e, (e, o) =>
    {
        FormationController.WoE === t && (FormationController.WoE = void 0), r?.(e, o)
    })
};
//# sourceMappingURL=FormationController.js.map
