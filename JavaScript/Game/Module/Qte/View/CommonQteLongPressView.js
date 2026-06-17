"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteLongPressView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../../Ui/UiManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteLongPressContext_1 = require("../CommonQte/CommonQteLongPressContext");
CommonQteViewBase_1 = require("./CommonQteViewBase");
class CommonQteLongPressItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$Xu = void 0;
        this.Tyr = void 0;
        this.DOt = void 0;
        this.Qtt = void 0;
        this.WXu = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([3, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {

        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(3)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {

        this.$Xu = this.GetButton(0);
        this.Tyr = this.GetTexture(1);
        this.DOt = this.GetSprite(2);
        this.Tyr?.SetFillAmount(0);
        this.$Xu?.OnPointDownCallBack.Bind(() =>
        {

            this.WXu?.OnPress()
        });
        this.$Xu?.OnPointUpCallBack.Bind(() =>
        {

            this.WXu?.OnRelease()
        });
        this.$Xu?.OnPointCancelCallBack.Bind(() =>
        {

            this.WXu?.OnRelease()
        });
        this.Qtt?.Hide()
    }
    OnBeforeDestroy()
    {

        this.$Xu?.OnPointDownCallBack.Unbind();
        this.$Xu?.OnPointUpCallBack.Unbind();
        this.$Xu?.OnPointCancelCallBack.Unbind();
        this.WXu = void 0
    }
    SetQteView(t)
    {

        this.WXu = t || void 0
    }
    RefreshAction(t)
    {

        Info_1.Info.IsInTouch() || this.Qtt?.RefreshByActionOrAxis(
        {

            ActionOrAxisName: t
        })
    }
    RefreshIcon(t)
    {

        this.DOt?.SetSprite(t, !1);
        this.DOt?.SetUIActive(!0)
    }
    RefreshProgress(t)
    {

        this.Tyr?.SetFillAmount(t)
    }
    ShowKeyItem()
    {

        this.Qtt?.Show()
    }
    HideKeyItem()
    {

        this.Qtt?.Hide()
    }
}
class CommonQteLongPressView extends CommonQteViewBase_1.CommonQteViewBase
{

    constructor()
    {

        super(...arguments);
        this.QXu = void 0;
        this.SPe = void 0;
        this.NQa = !1;
        this.FQa = "";
        this.iIl = -1;
        this.fS1 = void 0;
        this.$xt = t =>
        {

            "Start" === t ? this.IsQteEnd || (this.IsMobile || this.QXu?.ShowKeyItem(); this.IsQteStart = !0; this.IsQteInteractive = !0) : "Close" === t && UiManager_1.UiManager.CloseView("CommonQteLongPressView")
        };
        this.BOi = (t, i) =>
        {

            this.IsValidInput() ? this.bOi(i) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
        };
        this.jj_ = (t, i) =>
        {

            Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData.IsSwitchInteractOpen && 2 === ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData.State && this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && this.BOi(t, i)
        }
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.QXu = new CommonQteLongPressItem;
        var t = this.GetItem(0);
        t && (await this.QXu?.CreateByActorAsync(t.GetOwner()); this.QXu.SetQteView(this))
    }
    OnStart()
    {

        super.OnStart();
        this.QXu?.SetUiActive(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(0));
        this.SPe.BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy(), !this.IsQteEnd && this.fS1?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.fS1.HandleId);
        this.jQa();
        this.SPe?.Clear();
        this.fS1 = void 0;
        this.iIl = -1;
        this.FQa = "";
        this.QXu?.SetQteView(void 0)
    }
    SetQteContext(t)
    {

        var i;
        t instanceof CommonQteLongPressContext_1.CommonQteLongPressContext && (this.iIl = t.HandleId, (i = (this.fS1 = t).GetAction()) && (this.FQa = i; this.QXu?.RefreshAction(i)); this.IsQteInteractive = !1, (i = t.GetUiConfig()) && (this.IsQteInteractive = 0 === i.InteractiveTiming), (i = t.Resource?.Icon) ? this.QXu?.RefreshIcon(i) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "获取Qte图标失败", ["QteId", t.QteId]); this.Bfc(); this.SetQteActive(t))
    }
    PlayQteStart()
    {

        this.IsQteActive && !this.IsQteEnd && !this.IsQtePause && this.fS1 && (this.IsQtePlayStart = !0; this.QXu?.SetUiActive(!0); this.SPe?.PlayLevelSequenceByName("Start"); this.HQa(), ControllerHolder_1.ControllerHolder.CommonQteController.SetExpiredTimer(this.fS1))
    }
    CommonQteEnd(t)
    {

        this.iIl === t && this.HandleQteEnd()
    }
    RefreshOnBattleUiVisibleChanged()
    {

        var t;
        this.fS1 && 0 === this.fS1.Source && (t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20); this.SetActive(t))
    }
    HQa()
    {

        this.NQa || (this.NQa = !0; this.IsMobile) || (InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(this.FQa; this.BOi), Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QTE绑定Action", ["Action";
this.FQa]); this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.通用交互; this.jj_))
    }
    jQa()
    {

        this.NQa && (this.NQa = !1; this.IsMobile || (InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(this.FQa; this.BOi), Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QTE解绑Action", ["Action";
this.FQa]); this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.通用交互; this.jj_)))
    }
    OnPress()
    {

        this.IsValidInput() ? this.bOi(0) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
    }
    OnRelease()
    {

        this.IsValidInput() ? this.bOi(1) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
    }
    bOi(t)
    {

        this.fS1 && this.fS1.IsActive() && this.fS1.IsPending() && (0 === t ? this.fS1.Response() : this.fS1.ResponseEnd())
    }
    HandleQteEnd()
    {

        this.IsQteEnd || (this.IsQteEnd = !0; this.QXu?.HideKeyItem(); this.SPe?.StopCurrentSequence(); this.SPe?.PlayLevelSequenceByName("Close"); this.jQa())
    }
    OnQtePause()
    {

        this.jQa();
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this.fS1.HandleId)
    }
    OnQteResume()
    {

        this.IsQtePlayStart && this.HQa();
        this.IsQtePlayStart || this.PlayQteStart();
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this.fS1.HandleId)
    }
    OnTick(t)
    {

        !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this.fS1 || this.fS1.IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面Context已无效, 强制关闭界面", ["State";
this.fS1?.State]); this.HandleQteEnd()) : (this.fS1.UpdateTime(t); this.QXu?.RefreshProgress(this.fS1.GetProgress()), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this.Bfc()))
    }
    Bfc()
    {

        var t;
        this.fS1 && (t = this.fS1.GetUiConfig()) && (t = t.UIConfig; this.QXu?.GetRootItem().SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.QXu?.GetRootItem().SetAnchorOffset(t.AnchorOffset))
    }
}
exports.CommonQteLongPressView = CommonQteLongPressView;
//# sourceMappingURL=CommonQteLongPressView.js.map
