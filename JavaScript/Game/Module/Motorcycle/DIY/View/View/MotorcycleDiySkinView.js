"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiySkinView = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ModelUtil_1 = require("../../../../../../Core/Utils/ModelUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiBehaviorModelInput_1 = require("../../../../../Ui/Base/UiBehaviorModelInput");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil");
MotorcycleDiySkinListItem_1 = require("../../Item/MotorcycleDiySkinListItem");
MotorcycleDiySkinObtainItem_1 = require("../../Item/MotorcycleDiySkinObtainItem");
MotorcycleDiySkinTogItem_1 = require("../../Item/MotorcycleDiySkinTogItem");
MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiySkinView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Mw0 = void 0;
        this.Ew0 = void 0;
        this.Iw0 = void 0;
        this.ucc = void 0;
        this.Tw0 = void 0;
        this.lqe = void 0;
        this.Rw0 = void 0;
        this.ControlRotateComponent = void 0;
        this.mEg = 0;
        this.IUv = 0;
        this.Lw0 = [];
        this.ww0 = [];
        this.bw0 = .6;
        this.Pw0 = 10;
        this.OF0 = "FreeCase";
        this.Aw0 = !1;
        this.Uw0 = Rotator_1.Rotator.Create();
        this.Dw0 = Rotator_1.Rotator.Create();
        this.xw0 = Rotator_1.Rotator.Create();
        this.Bw0 = 0;
        this.kw0 = void 0;
        this.FF0 = Vector_1.Vector.Create();
        this.NF0 = Vector_1.Vector.Create();
        this.VF0 = Vector_1.Vector.Create();
        this.HF0 = Vector_1.Vector.Create();
        this.rUv = Vector_1.Vector.Create();
        this.jF0 = !1;
        this.$F0 = () =>
        {
            this.WF0(this.OF0), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.InitAutoRotateParam(this.Pw0, 1, !0)
        };
        this.Zmf = () =>
        {
            return new MotorcycleDiySkinListItem_1.MotorcycleDiySkinListItem
        };
        this.qw0 = () =>
        {
            this.Gw0();
            this.Aw0 = !1
        };
        this.Ow0 = t =>
        {
            var i = this.xig();
            (!i || (this.Bw0 += t / 1e3; t = MathUtils_1.MathUtils.Clamp(this.Bw0 / this.bw0, 0, 1), Rotator_1.Rotator.Lerp(this.Dw0; this.Uw0; this.Fw0(t); this.xw0), i.K2_SetActorRotation(this.xw0.ToUeRotator(), !1), 1 <= t)) && this.qw0()
        };
        this.Nw0 = () =>
        {
            this.Aw0 || (MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!1); this.ControlRotateComponent?.ResumeFromCurrentActorRotation())
        };
        this.Vw0 = () =>
        {
            this.Aw0 || (this.ControlRotateComponent?.Deactivate(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!0))
        };
        this.p5t = () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorSkin_Tips03") : ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorSkinRequest(this.mEg, () =>
            {
                this.Hw0();
                this.jw0();
                var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(this.mEg);
                t && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorSkin_Tips01", t))
            })
        };
        this.pw0 = () =>
        {
            this.IUv = this.mEg
        };
        this.$w0 = t => t !== this.mEg;
        this.Ww0 = t =>
        {
            this.Ew0.SetToggleStateForce(0, !1);
            this.Tw0.RefreshByData(this.Lw0);
            this.mEg = t;
            this.KF0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(t; this.$F0);
            this.jw0()
        };
        this.Kw0 = t =>
        {
            this.Mw0.SetToggleStateForce(0, !1);
            this.Tw0.RefreshByData(this.ww0);
            this.mEg = t;
            this.KF0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(t; this.$F0);
            this.jw0();
            this.Ew0.SetRedDotVisible(!1), ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotForAnyItem(t)
        };
        this.plo = () =>
        {
            this.Xw0()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIExtendToggle], [3, UE.UIText], [4, UE.UIText], [12, UE.UIText], [5, UE.UIVerticalLayout], [6, UE.UIItem], [8, UE.UIItem], [9, UE.UIButtonComponent], [10, UE.UIDraggableComponent], [11, UE.UIItem], [13, UE.UIButtonComponent]];
        this.BtnBindInfo = [[13;
this.plo]]
    }
    OnBeforeCreate()
    {
        this.Rw0 = new UiBehaviorModelInput_1.UiBehaviorModelInput;
        this.AddUiBehavior(this.Rw0)
    }
    async OnBeforeStartAsync()
    {
        this.Mw0 = new MotorcycleDiySkinTogItem_1.MotorcycleDiySkinTogItem;
        this.Ew0 = new MotorcycleDiySkinTogItem_1.MotorcycleDiySkinTogItem;
        this.Iw0 = new MotorcycleDiySkinObtainItem_1.MotorcycleDiySkinObtainItem;
        this.ucc = new ButtonItem_1.ButtonItem;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.Tw0 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5); this.Zmf), await Promise.all([this.Mw0.CreateThenShowByActorAsync(this.GetExtendToggle(1).GetOwner());
this.Ew0.CreateThenShowByActorAsync(this.GetExtendToggle(2).GetOwner());
this.Iw0.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
this.ucc.CreateThenShowByActorAsync(this.GetButton(9).GetOwner());
this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())]);
        this.Mw0.CanExecuteChange = this.$w0;
        this.Ew0.CanExecuteChange = this.$w0;
        this.Mw0.OnClickToggleBack = this.Ww0;
        this.Ew0.OnClickToggleBack = this.Kw0;
        this.Iw0.OnClickObtainBack = this.pw0;
        this.Lw0 = this.Qw0(!1);
        this.ww0 = this.Qw0(!0);
        this.ucc.SetFunction(this.p5t);
        this.Hw0(!0);
        this.jw0();
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin() ? this.Lw0 : this.ww0;
        this.Tw0.RefreshByData(t);
        this.bw0 = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiySkinCloseResetTime");
        this.Pw0 = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiySkinRotateTime");
        this.OF0 = CommonParamById_1.configCommonParamById.GetStringConfig("MotorDiySkinRotateCase")
    }
    OnHandleLoadScene()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor()
    }
    OnBeforeShow()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!0), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0);
        this.Yw0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(this.mEg; this.$F0);
        this.TUv()
    }
    OnAfterShow()
    {
        this.Gw0();
        this.Aw0 = !1;
        this.ControlRotateComponent?.Activate();
        this.zw0();
        this.ControlRotateComponent?.Deactivate();
        this.$F0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!0)
    }
    OnBeforeHide()
    {
        this.KF0();
        this.Aw0 || (this.Gw0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!1), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!1); this.ControlRotateComponent?.Deactivate())
    }
    OnHandleReleaseScene()
    {
        this.Gw0();
        this.KF0();
        this.Aw0 && (this.Aw0 = !1; this.ControlRotateComponent?.Deactivate()), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    zw0()
    {
        var t = this.xig();
        t && this.Uw0.FromUeRotator(t.K2_GetActorRotation())
    }
    xig()
    {
        return (MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel()?.CheckGetComponent(1))?.GetActor()
    }
    Yw0()
    {
        var t, i;
        e = MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel();
        e && (t = e.CheckGetComponent(43)) && (i = ModelUtil_1.ModelUtil.GetUiModelRotateSettings(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_SKIN_VIEW_MODEL_ROTATE_CONFIG_ID), t.InitDataByConfig(i); i = {
            DragComponent: this.GetDraggable(10),
            ModelBase: e
        }; this.Rw0.InitData(i); this.Rw0.OnDragBegin = this.Nw0; this.Rw0.OnDragEnd = this.Vw0; this.Rw0.OnGamepadInputBegin = this.Nw0; this.Rw0.OnGamepadInputEnd = this.Vw0; this.ControlRotateComponent = t)
    }
    WF0(t)
    {
        this.KF0();
        var i = MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel()?.CheckGetComponent(1);
        e = i?.Actor;
        i = i?.MainMeshComponent;
        t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(t), 1);
        e && i && t && (this.FF0.FromUeVector(e.D_K2_GetActorLocation()); this.NF0.FromUeVector(i.RelativeLocation); this.VF0.FromUeVector(t.D_K2_GetActorLocation()); this.NF0.Addition(this.FF0; this.HF0); this.HF0.Subtraction(this.VF0; this.HF0), e.D_K2_SetActorLocation(this.VF0.ToUeVector(), !1, void 0, !1), i.K2_SetRelativeLocation(this.HF0.ToUeVectorOld(), !1, void 0, !1); this.jF0 = !0)
    }
    KF0()
    {
        var t;
        this.jF0 && ((t = MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel()?.CheckGetComponent(1))?.Actor?.D_K2_SetActorLocation(this.FF0.ToUeVector(), !1, void 0, !1), t?.MainMeshComponent?.K2_SetRelativeLocation(this.rUv.ToUeVectorOld(), !1, void 0, !1); this.jF0 = !1)
    }
    Qw0(t)
    {
        var i = [];
        let e = 0;
        o = 0;
        s = 0;
        return t || (e = 1; o = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.length; s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.length), i.push(new MotorcycleDiyDefine_1.MotorcycleDiySkinListItemData(1, e)), i.push(new MotorcycleDiyDefine_1.MotorcycleDiySkinListItemData(2, o)), i.push(new MotorcycleDiyDefine_1.MotorcycleDiySkinListItemData(3, s)), i
    }
    jw0()
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.HasSkin(this.mEg);
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId() === this.mEg;
        e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(this.mEg);
        this.GetItem(11).SetUIActive(!t);
        this.ucc.SetUiActive(t), e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.BgDescription), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), e.TypeDescription), t || this.Iw0.Refresh(e.ItemAccess));
        this.ucc.SetEnableClick(!i);
        this.ucc.SetLocalTextNew(i ? "MotorSkin_OnUse" : "MotorSkin_UseButton")
    }
    Hw0(i = !1)
    {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel;
        o = e.GetEquippedSkinId();
        s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetAllMotorSkinList();
        r = [this.Mw0;
this.Ew0];
        for (let t = 0; t < s.length; t++)
        {
            var h = r[t];
            l = s[t];
            a = e.HasSkin(l.Id);
            n = o === l.Id;
            _ = e.RedDotHasNewItem(l.Id);
            h.Refresh(l.Id);
            h.SetEquippedStatus(n);
            h.SetLockedStatus(!a);
            h.SetRedDotVisible(_), i && (this.mEg = o; h.SetToggleStateForce(n ? 1 : 0, !1))
        }
    }
    TUv()
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel;
        this.IUv === this.mEg && t.HasSkin(this.mEg) && (t.CheckRedDotForAnyItem(this.mEg); this.IUv = 0);
        this.Hw0()
    }
    Xw0()
    {
        var t;
        this.Aw0 || (this.Aw0 = !0, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!1), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!1); this.ControlRotateComponent?.Deactivate(); this.KF0(); this.Jw0() || (this.Aw0 = !1); t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(t, () =>
        {
            this.CloseMe()
        }))
    }
    Jw0()
    {
        var t = this.xig();
        return !(!t || this.bw0 <= 0) && (this.Dw0.FromUeRotator(t.K2_GetActorRotation()); this.Bw0 = 0; this.Gw0(); this.kw0 = TimerSystem_1.TimerSystem.Forever(this.Ow0, TimerSystem_1.MIN_TIME, 1, void 0, "MotorcycleDiySkinView.CloseRotationRollback"), void 0 !== this.kw0)
    }
    Gw0()
    {
        var t = this.kw0;
        t && TimerSystem_1.TimerSystem.Has(t) && TimerSystem_1.TimerSystem.Remove(t);
        this.kw0 = void 0
    }
    Fw0(t)
    {
        t = 1 - t;
        return 1 - t * t * t
    }
}
exports.MotorcycleDiySkinView = MotorcycleDiySkinView;
//# sourceMappingURL=MotorcycleDiySkinView.js.map
