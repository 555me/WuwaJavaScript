"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteLongPressItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
CommonQteLongPressContext_1 = require("../CommonQte/CommonQteLongPressContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteLongPressItem extends CommonQteItemBase_1.CommonQteItemBase
{

    constructor()
    {

        super(...arguments);
        this.FQa = "";
        this.iIl = -1;
        this.NQa = !1;
        this.fS1 = void 0;
        this.SPe = void 0;
        this.dbe = 0;
        this.$Xu = void 0;
        this.Tyr = void 0;
        this.gQc = void 0;
        this.Qtt = void 0;
        this.$xt = t =>
        {

            "Start" === t ? this.IsQteEnd || (this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile || this.Qtt?.Show(); this.IsQteStart = !0; this.IsQteInteractive = !0) : "Close" === t && this.Destroy()
        };
        this.BOi = (t, i) =>
        {

            this.IsValidInput() ? (this.bOi(i); 0 === i ? this.$Xu?.SetSelectionState(2) : this.$Xu?.SetSelectionState(0)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
        };
        this.jj_ = (t, i) =>
        {

            Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData.IsSwitchInteractOpen && 2 === ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData.State && this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && this.BOi(t, i)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UISliderComponent]], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([5, UE.UIItem]); this.ComponentRegisterInfos.push([6, UE.UIItem]))
    }
    async OnBeforeStartAsync()
    {

        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(6)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {

        var t;
        super.OnStart();
        this.$Xu = this.GetButton(0);
        this.Tyr = this.GetTexture(1);
        this.gQc = this.GetSlider(4);
        this.gQc?.SetValue(1);
        this.gQc?.SetSelfInteractive(!1);
        this.GetItem(3)?.SetUIActive(!1);
        this.GetText(2)?.SetUIActive(!1);
        this.$Xu?.OnPointDownCallBack.Bind(() =>
        {

            this.OnPress()
        });
        this.$Xu?.OnPointUpCallBack.Bind(() =>
        {

            this.OnRelease()
        });
        this.$Xu?.OnPointCancelCallBack.Bind(() =>
        {

            this.OnRelease()
        });
        this.Qtt ? this.Qtt?.Hide() : this.GetItem(6)?.SetUIActive(!1);
        this.SetUiActive(!1), Info_1.Info.IsInTouch() ? this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem) : (t = this.GetItem(5); this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.SetAttachRootItem(t));
        this.SPe.BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy(), !this.IsQteEnd && this.fS1?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.fS1.HandleId);
        this.jQa();
        this.$Xu?.OnPointDownCallBack.Unbind();
        this.$Xu?.OnPointUpCallBack.Unbind();
        this.$Xu?.OnPointCancelCallBack.Unbind();
        this.SPe?.Clear();
        this.fS1 = void 0;
        this.iIl = -1;
        this.FQa = ""
    }
    SetQteContext(t)
    {

        var i, s;
        t instanceof CommonQteLongPressContext_1.CommonQteLongPressContext && (this.iIl = t.HandleId, (i = (this.fS1 = t).GetAction()) && (this.FQa = i, Info_1.Info.IsInTouch() || this.Qtt?.RefreshByActionOrAxis(
        {

            ActionOrAxisName: i
        })); this.IsQteInteractive = !1, (i = t.GetUiConfig()) && (this.IsQteInteractive = 0 === i.InteractiveTiming); i = i?.UIConfig.TextId; s = this.GetText(2), i && (LguiUtil_1.LguiUtil.SetLocalTextNew(s, i), s?.SetUIActive(!0)); this.GetItem(3)?.SetUIActive(!t.IsPermanent); this.Bfc(); this.SetQteActive(t))
    }
    PlayQteStart()
    {

        this.IsQteActive && !this.IsQteEnd && !this.IsQtePause && this.fS1 && (this.IsQtePlayStart = !0; this.SetUiActive(!0); this.SPe?.PlayLevelSequenceByName("Start"); this.HQa(), ControllerHolder_1.ControllerHolder.CommonQteController.SetExpiredTimer(this.fS1))
    }
    CommonQteEnd(t)
    {

        this.iIl === t && this.HandleQteEnd()
    }
    RefreshOnBattleUiVisibleChanged()
    {

        var t;
        this.IsAttaching || 0 === this.fS1?.Source && (t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20); this.SetActive(t))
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

        this.IsQteEnd || (this.IsQteEnd = !0; this.Qtt?.Hide(); this.SPe?.StopCurrentSequence(); this.SPe?.PlayLevelSequenceByName("Close"); this.jQa(); this.ClearTickTimer())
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

        this.RootItem?.IsValid() ? !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this.fS1 || this.fS1.IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面Context已无效, 强制关闭界面", ["State";
this.fS1?.State]); this.HandleQteEnd()) : (this.fS1.UpdateTime(t); this.fS1.IsPermanent || this.gQc?.SetValue(this.fS1?.GetRemainingTimeProgress() ?? 1); this.fS1 && (this.dbe = this.fS1.GetProgress()); this.Tyr?.SetFillAmount(this.dbe), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this.Bfc())) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Item已销毁, 强制停止Qte"); this.HandleQteEnd())
    }
    Bfc()
    {

        var t;
        this.fS1 && (t = this.fS1.GetUiConfig()) && (t = t.UIConfig; this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem?.SetAnchorOffset(t.AnchorOffset); this.IsAttaching) && this.Reattach(this.fS1)
    }
}
exports.CommonQteLongPressItem = CommonQteLongPressItem;
//# sourceMappingURL=CommonQteLongPressItem.js.map
