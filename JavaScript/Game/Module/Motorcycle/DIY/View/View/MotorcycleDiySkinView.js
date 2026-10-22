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
        this.eb0 = void 0;
        this.tb0 = void 0;
        this.ib0 = void 0;
        this.ucc = void 0;
        this.rb0 = void 0;
        this.lqe = void 0;
        this.ob0 = void 0;
        this.ControlRotateComponent = void 0;
        this.mEg = 0;
        this.mvy = 0;
        this.nb0 = [];
        this.sb0 = [];
        this.ab0 = .6;
        this.hb0 = 10;
        this.yN0 = "FreeCase";
        this.lb0 = !1;
        this._b0 = Rotator_1.Rotator.Create();
        this.ub0 = Rotator_1.Rotator.Create();
        this.cb0 = Rotator_1.Rotator.Create();
        this.db0 = 0;
        this.mb0 = void 0;
        this.SN0 = Vector_1.Vector.Create();
        this.MN0 = Vector_1.Vector.Create();
        this.EN0 = Vector_1.Vector.Create();
        this.IN0 = Vector_1.Vector.Create();
        this.T0y = Vector_1.Vector.Create();
        this.TN0 = !1;
        this.RN0 = () =>
        {
            this.LN0(this.yN0), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.InitAutoRotateParam(this.hb0, 1, !0)
        };
        this.Zmf = () =>
        {
            return new MotorcycleDiySkinListItem_1.MotorcycleDiySkinListItem
        };
        this.gb0 = () =>
        {
            this.fb0();
            this.lb0 = !1
        };
        this.Cb0 = t =>
        {
            var i = this.xig();
            (!i || (this.db0 += t / 1e3; t = MathUtils_1.MathUtils.Clamp(this.db0 / this.ab0, 0, 1), Rotator_1.Rotator.Lerp(this.ub0; this._b0; this.pb0(t); this.cb0), i.K2_SetActorRotation(this.cb0.ToUeRotator(), !1), 1 <= t)) && this.gb0()
        };
        this.vb0 = () =>
        {
            this.lb0 || (MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!1); this.ControlRotateComponent?.ResumeFromCurrentActorRotation())
        };
        this.yb0 = () =>
        {
            this.lb0 || (this.ControlRotateComponent?.Deactivate(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!0))
        };
        this.p5t = () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorSkin_Tips03") : ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorSkinRequest(this.mEg, () =>
            {
                this.Sb0();
                this.Mb0();
                var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(this.mEg);
                t && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorSkin_Tips01", t))
            })
        };
        this.Yw0 = () =>
        {
            this.mvy = this.mEg
        };
        this.Eb0 = t => t !== this.mEg;
        this.Ib0 = t =>
        {
            this.tb0.SetToggleStateForce(0, !1);
            this.rb0.RefreshByData(this.nb0);
            this.mEg = t;
            this.wN0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(t; this.RN0);
            this.Mb0()
        };
        this.Tb0 = t =>
        {
            this.eb0.SetToggleStateForce(0, !1);
            this.rb0.RefreshByData(this.sb0);
            this.mEg = t;
            this.wN0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(t; this.RN0);
            this.Mb0();
            this.tb0.SetRedDotVisible(!1), ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotForAnyItem(t)
        };
        this.plo = () =>
        {
            this.Lb0()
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
        this.ob0 = new UiBehaviorModelInput_1.UiBehaviorModelInput;
        this.AddUiBehavior(this.ob0)
    }
    async OnBeforeStartAsync()
    {
        this.eb0 = new MotorcycleDiySkinTogItem_1.MotorcycleDiySkinTogItem;
        this.tb0 = new MotorcycleDiySkinTogItem_1.MotorcycleDiySkinTogItem;
        this.ib0 = new MotorcycleDiySkinObtainItem_1.MotorcycleDiySkinObtainItem;
        this.ucc = new ButtonItem_1.ButtonItem;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.rb0 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5); this.Zmf), await Promise.all([this.eb0.CreateThenShowByActorAsync(this.GetExtendToggle(1).GetOwner());
this.tb0.CreateThenShowByActorAsync(this.GetExtendToggle(2).GetOwner());
this.ib0.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
this.ucc.CreateThenShowByActorAsync(this.GetButton(9).GetOwner());
this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())]);
        this.eb0.CanExecuteChange = this.Eb0;
        this.tb0.CanExecuteChange = this.Eb0;
        this.eb0.OnClickToggleBack = this.Ib0;
        this.tb0.OnClickToggleBack = this.Tb0;
        this.ib0.OnClickObtainBack = this.Yw0;
        this.nb0 = this.Rb0(!1);
        this.sb0 = this.Rb0(!0);
        this.ucc.SetFunction(this.p5t);
        this.Sb0(!0);
        this.Mb0();
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin() ? this.nb0 : this.sb0;
        this.rb0.RefreshByData(t);
        this.ab0 = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiySkinCloseResetTime");
        this.hb0 = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiySkinRotateTime");
        this.yN0 = CommonParamById_1.configCommonParamById.GetStringConfig("MotorDiySkinRotateCase")
    }
    OnHandleLoadScene()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor()
    }
    OnBeforeShow()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!0), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0);
        this.wb0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(this.mEg; this.RN0);
        this.gvy()
    }
    OnAfterShow()
    {
        this.fb0();
        this.lb0 = !1;
        this.ControlRotateComponent?.Activate();
        this.bb0();
        this.ControlRotateComponent?.Deactivate();
        this.RN0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!0)
    }
    OnBeforeHide()
    {
        this.wN0();
        this.lb0 || (this.fb0(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!1), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!1); this.ControlRotateComponent?.Deactivate())
    }
    OnHandleReleaseScene()
    {
        this.fb0();
        this.wN0();
        this.lb0 && (this.lb0 = !1; this.ControlRotateComponent?.Deactivate()), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    bb0()
    {
        var t = this.xig();
        t && this._b0.FromUeRotator(t.K2_GetActorRotation())
    }
    xig()
    {
        return (MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel()?.CheckGetComponent(1))?.GetActor()
    }
    wb0()
    {
        var t, i;
        e = MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel();
        e && (t = e.CheckGetComponent(43)) && (i = ModelUtil_1.ModelUtil.GetUiModelRotateSettings(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_SKIN_VIEW_MODEL_ROTATE_CONFIG_ID), t.InitDataByConfig(i); i = {
            DragComponent: this.GetDraggable(10),
            ModelBase: e
        }; this.ob0.InitData(i); this.ob0.OnDragBegin = this.vb0; this.ob0.OnDragEnd = this.yb0; this.ob0.OnGamepadInputBegin = this.vb0; this.ob0.OnGamepadInputEnd = this.yb0; this.ControlRotateComponent = t)
    }
    LN0(t)
    {
        this.wN0();
        var i = MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel()?.CheckGetComponent(1);
        e = i?.Actor;
        i = i?.MainMeshComponent;
        t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(t), 1);
        e && i && t && (this.SN0.FromUeVector(e.D_K2_GetActorLocation()); this.MN0.FromUeVector(i.RelativeLocation); this.EN0.FromUeVector(t.D_K2_GetActorLocation()); this.MN0.Addition(this.SN0; this.IN0); this.IN0.Subtraction(this.EN0; this.IN0), e.D_K2_SetActorLocation(this.EN0.ToUeVector(), !1, void 0, !1), i.K2_SetRelativeLocation(this.IN0.ToUeVectorOld(), !1, void 0, !1); this.TN0 = !0)
    }
    wN0()
    {
        var t;
        this.TN0 && ((t = MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.GetMotorModel()?.CheckGetComponent(1))?.Actor?.D_K2_SetActorLocation(this.SN0.ToUeVector(), !1, void 0, !1), t?.MainMeshComponent?.K2_SetRelativeLocation(this.T0y.ToUeVectorOld(), !1, void 0, !1); this.TN0 = !1)
    }
    Rb0(t)
    {
        var i = [];
        let e = 0;
        o = 0;
        s = 0;
        return t || (e = 1; o = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.length; s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.length), i.push(new MotorcycleDiyDefine_1.MotorcycleDiySkinListItemData(1, e)), i.push(new MotorcycleDiyDefine_1.MotorcycleDiySkinListItemData(2, o)), i.push(new MotorcycleDiyDefine_1.MotorcycleDiySkinListItemData(3, s)), i
    }
    Mb0()
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.HasSkin(this.mEg);
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId() === this.mEg;
        e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(this.mEg);
        this.GetItem(11).SetUIActive(!t);
        this.ucc.SetUiActive(t), e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.BgDescription), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), e.TypeDescription), t || this.ib0.Refresh(e.ItemAccess));
        this.ucc.SetEnableClick(!i);
        this.ucc.SetLocalTextNew(i ? "MotorSkin_OnUse" : "MotorSkin_UseButton")
    }
    Sb0(i = !1)
    {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel;
        o = e.GetEquippedSkinId();
        s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetAllMotorSkinList();
        r = [this.eb0;
this.tb0];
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
    gvy()
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel;
        this.mvy === this.mEg && t.HasSkin(this.mEg) && (t.CheckRedDotForAnyItem(this.mEg); this.mvy = 0);
        this.Sb0()
    }
    Lb0()
    {
        var t;
        this.lb0 || (this.lb0 = !0, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetAutoRotate(!1), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!1); this.ControlRotateComponent?.Deactivate(); this.wN0(); this.Pb0() || (this.lb0 = !1); t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(t, () =>
        {
            this.CloseMe()
        }))
    }
    Pb0()
    {
        var t = this.xig();
        return !(!t || this.ab0 <= 0) && (this.ub0.FromUeRotator(t.K2_GetActorRotation()); this.db0 = 0; this.fb0(); this.mb0 = TimerSystem_1.TimerSystem.Forever(this.Cb0, TimerSystem_1.MIN_TIME, 1, void 0, "MotorcycleDiySkinView.CloseRotationRollback"), void 0 !== this.mb0)
    }
    fb0()
    {
        var t = this.mb0;
        t && TimerSystem_1.TimerSystem.Has(t) && TimerSystem_1.TimerSystem.Remove(t);
        this.mb0 = void 0
    }
    pb0(t)
    {
        t = 1 - t;
        return 1 - t * t * t
    }
}
exports.MotorcycleDiySkinView = MotorcycleDiySkinView;
//# sourceMappingURL=MotorcycleDiySkinView.js.map
