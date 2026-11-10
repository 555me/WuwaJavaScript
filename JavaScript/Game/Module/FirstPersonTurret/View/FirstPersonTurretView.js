"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FirstPersonTurretView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
BattleSkillItem_1 = require("../../BattleUi/Views/BattleSkillItem");
LOW_HP_PERCENT = .2;
PS_FEEDBACK_ID = "FirstPersonTurret";
class FirstPersonTurretSkillItem extends BattleSkillItem_1.BattleSkillItem
{
    constructor()
    {
        super(...arguments);
        this.CSo = void 0;
        this.CYv = new Set
    }
    Initialize(t)
    {
        var e = "number" == typeof t ?
        {
            InputIndex: t
        } : t;
        this.CSo = "number" == typeof t ? void 0 : t.ButtonType, super.Initialize(e.InputIndex)
    }
    Refresh(t)
    {
        super.Refresh(t);
        this.pYv()
    }
    RefreshKey()
    {
        this.KeyItem?.SetActive(!1)
    }
    Reset()
    {
        this.RestoreActionInput(), super.Reset()
    }
    GetTurretButtonType()
    {
        return this.CSo
    }
    RestoreActionInput()
    {
        var t = Global_1.Global.CharacterController;
        if (t)
            for (const e of this.CYv) t.SetActionEnable(e, !0);
        this.CYv.clear()
    }
    pYv()
    {
        var t = this.SkillButtonData?.GetActionName();
        t && (Global_1.Global.CharacterController?.SetActionEnable(t, !1); this.CYv.add(t))
    }
}
class FirstPersonTurretRoleHpPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.iYu = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(0)?.GetOwner();
        t && (this.iYu = new FirstPersonTurretRoleHpItem; this.AddChild(this.iYu), await this.iYu.OnlyCreateByActorAsync(t))
    }
    OnStart()
    {
        this.GetItem(1)?.SetUIActive(!1);
        this.GetItem(2)?.SetUIActive(!1);
        this.GetItem(3)?.SetUIActive(!1);
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(5)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1)
    }
    Refresh(t, e)
    {
        this.iYu?.Refresh(t, e)
    }
    Tick(t)
    {
        this.iYu?.Tick(t)
    }
}
class FirstPersonTurretRoleHpItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.nKu = void 0;
        this.vKd = void 0;
        this.yKd = void 0;
        this.aKu = void 0;
        this.SKd = void 0;
        this.MKd = void 0;
        this.EKd = void 0;
        this.Cmt = 0;
        this.dmt = new UE.Margin;
        this.snt = -1;
        this.j1t = 0;
        this.W1t = 0;
        this.IKd = -1;
        this.TKd = 0;
        this.LKd = 0;
        this.hKc = 1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UINiagara], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UISprite], [11, UE.UIItem]]
    }
    OnStart()
    {
        this.nKu = this.GetSprite(0);
        this.vKd = this.GetSprite(3);
        this.yKd = this.GetSprite(4);
        this.aKu = this.GetSprite(5);
        this.SKd = this.GetText(1);
        this.MKd = this.GetText(7);
        this.EKd = this.GetItem(8).GetOwner().GetComponentByClass(UE.LGUICanvas.StaticClass());
        this.Cmt = this.SKd.GetWidth();
        this.TKd = CommonParamById_1.configCommonParamById.GetIntConfig("PlayerHPAttenuateBufferSpeed");
        this.GetUiNiagara(6)?.SetUIActive(!1);
        this.GetSprite(10)?.SetUIActive(!1);
        this.GetItem(11)?.SetUIActive(!1);
        this.GetText(2)?.SetUIActive(!1);
        this._Up()
    }
    Refresh(t, e)
    {
        this.Pnt(t, e)
    }
    Tick(t)
    {
        this.nmt(t)
    }
    _Up()
    {
        this.vKd.SetUIActive(!1);
        this.nKu.SetUIActive(!0);
        this.yKd.SetUIActive(!1);
        this.aKu.SetUIActive(!1)
    }
    Pnt(t, e)
    {
        var i;
        e <= 0 || (i = (this.LKd = t) / (this.hKc = e); this.dmt.Right = -(1 - i) * this.Cmt; this.EKd.SetRectClipOffset(this.dmt); t = Math.ceil(t) + "/" + Math.ceil(e); this.SKd.SetText(t); this.MKd.SetText(t); this.Cst(i); this.fst(); this.snt = i)
    }
    Cst(t)
    {
        (t <= LOW_HP_PERCENT ? (this.vKd.SetUIActive(!0); this.nKu.SetUIActive(!1); this.vKd) : (this.vKd.SetUIActive(!1); this.nKu.SetUIActive(!0); this.nKu)).SetFillAmount(t)
    }
    fst()
    {
        var t = this.LKd / this.hKc;
        e = this.snt;
        e <= t || (this.j1t = t; this.W1t = e; this.IKd = 0)
    }
    ist()
    {
        this.j1t = 0;
        this.W1t = 0;
        this.IKd = -1;
        this.yKd.SetUIActive(!1)
    }
    nmt(t)
    {
        var e; -
        1 !== this.IKd && (this.IKd >= this.TKd ? this.ist() : this.j1t >= this.W1t || (e = this.IKd / this.TKd; e = MathUtils_1.MathUtils.Lerp(this.W1t; this.j1t, e); this.yKd.SetFillAmount(e); this.yKd.SetUIActive(!0); this.IKd = this.IKd + t))
    }
}
class FirstPersonTurretView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.OnExitClicked = void 0;
        this.jet = void 0;
        this.det = [];
        this.wa0 = new Map;
        this.cFv = void 0;
        this.VNd = void 0;
        this.dFv = void 0;
        this.mFv = void 0;
        this.ba0 = () =>
        {
            this.OnExitClicked?.()
        };
        this.lqt = () =>
        {
            this.rfy()
        };
        this.uZe = () =>
        {
            this.Cet()
        };
        this.gZe = (t, e) =>
        {
            this.Pa0(t; t =>
            {
                t.GetSkillButtonData() && t.RefreshEnable()
            })
        };
        this.pZe = t =>
        {
            this.Pa0(t; t =>
            {
                t.GetSkillButtonData() && (t.RefreshVisible(), t.RefreshKey())
            })
        };
        this.vZe = t =>
        {
            this.Pa0(t; t =>
            {
                t.GetSkillButtonData() && t.RefreshDynamicEffect()
            })
        };
        this.b6g = (t; e = -1; i = 0) =>
        {
            this.Pa0(t; t =>
            {
                t.GetSkillButtonData() && t.RefreshCustomHdData(e, i)
            })
        };
        this.EZe = t =>
        {
            this.Aa0(t)
        };
        this.yZe = t =>
        {
            this.Pa0(t; t =>
            {
                t.RefreshAttribute(!0)
            })
        };
        this.IZe = t =>
        {
            this.Pa0(t; t =>
            {
                t.RefreshSkillIcon(), t.RefreshSkillName()
            })
        };
        this.TZe = t =>
        {
            this.Pa0(t; t =>
            {
                t.RefreshSkillCoolDown()
            })
        };
        this.lvl = t =>
        {
            this.Pa0(t; t =>
            {
                t.RefreshSkillButtonLongPress(), t.RefreshConfigLongPress()
            })
        };
        this.$Xd = t =>
        {
            this.Pa0(t; t =>
            {
                t.RefreshExtraEffect()
            })
        }
    }
    OnRegisterComponent()
    {
        Info_1.Info.IsInTouch() ? this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIItem]] : this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.GetItem((Info_1.Info.IsInTouch(), 0))?.SetUIActive(!1);
        this.jet = this.GetButton(Info_1.Info.IsInTouch() ? 6 : 5);
        this.jet?.OnClickCallBack.Bind(this.ba0), await Promise.all([this.gFv();
this.Ua0()]);
        this.rfy();
        this.Cet();
        for (const t of this.det) t.RefreshEnable(!0), t.RefreshSkillCoolDownOnShow()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDataRefresh; this.uZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonEnableRefresh; this.gZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh; this.pZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh; this.vZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCustomRefresh; this.b6g), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; this.EZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh; this.yZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh; this.IZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCdRefresh; this.TZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh; this.lvl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh; this.$Xd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataRefresh; this.uZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonEnableRefresh; this.gZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh; this.pZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh; this.vZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCustomRefresh; this.b6g), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; this.EZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh; this.yZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh; this.IZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh; this.TZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh; this.lvl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh; this.$Xd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnAfterShow()
    {
        this.rfy()
    }
    OnTick(t)
    {
        this.fFv();
        this.CFv();
        this.cFv?.Tick(t);
        for (const e of this.det) e.Tick(t)
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.GamepadController.RemoveFeedbackReason("FirstPersonTurret");
        this.cFv = void 0;
        for (const t of this.det) t.RestoreActionInput(), t.Destroy();
        this.det.length = 0;
        this.wa0.clear();
        this.pFv()
    }
    async gFv()
    {
        var t = this.GetItem(Info_1.Info.IsInTouch() ? 7 : 6)?.GetOwner();
        t && (this.cFv = new FirstPersonTurretRoleHpPanel; this.AddChild(this.cFv), await this.cFv.OnlyCreateByActorAsync(t))
    }
    pFv()
    {
        this.VNd = void 0;
        this.dFv = void 0;
        this.mFv = void 0
    }
    fFv()
    {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
        t ? (t = t.GetSkillComp()?.AttrSet_?.Attrs_; this.VNd = t || void 0) : this.VNd = void 0
    }
    CFv()
    {
        var t, e;
        this.VNd && (t = this.VNd.Get(3) ?? 0; e = this.VNd.Get(2) ?? 0; this.vFv(t, e))
    }
    vFv(t, e)
    {
        this.dFv === t && this.mFv === e || (this.dFv = t; this.mFv = e; this.cFv?.Refresh(this.dFv; this.mFv))
    }
    async Ua0()
    {
        Info_1.Info.IsInTouch() ? await Promise.all([this.Da0(this.GetButton(2),
            {
                InputIndex: 0,
                ButtonType: 4
            });
this.Da0(this.GetButton(3),
            {
                InputIndex: 1,
                ButtonType: 4
            });
this.Da0(this.GetButton(4),
            {
                InputIndex: 2,
                ButtonType: 6
            });
this.Da0(this.GetButton(5),
            {
                InputIndex: 3,
                ButtonType: 8
            })]) : await Promise.all([this.Da0(this.GetButton(2),
            {
                InputIndex: 0,
                ButtonType: 4
            });
this.Da0(this.GetButton(3),
            {
                InputIndex: 1,
                ButtonType: 6
            });
this.Da0(this.GetButton(4),
            {
                InputIndex: 2,
                ButtonType: 8
            })])
    }
    async Da0(t, e)
    {
        var i;
        t = t?.GetOwner();
        t && (await (i = new FirstPersonTurretSkillItem).NewByRootActorAsync(t, e); this.det.push(i), void 0 !== (t = i.GetTurretButtonType())) && ((e = this.wa0.get(t)) ? e.push(i) : this.wa0.set(t, [i]))
    }
    Cet()
    {
        this.Aa0(4);
        this.Aa0(6);
        this.Aa0(8)
    }
    Aa0(i)
    {
        this.Pa0(i; t =>
        {
            var e = ModelManager_1.ModelManager.SkillButtonUiModel?.GetSkillButtonDataByButton(i);
            e && e.GetSkillId() ? t.Refresh(e) : t.Deactivate()
        })
    }
    Pa0(t, e)
    {
        t = this.wa0.get(t);
        if (t)
            for (const i of t) e(i)
    }
    rfy()
    {
        Info_1.Info.IsInGamepad() ? ControllerHolder_1.ControllerHolder.GamepadController.TryAddFeedbackReason("FirstPersonTurret", PS_FEEDBACK_ID) : ControllerHolder_1.ControllerHolder.GamepadController.RemoveFeedbackReason("FirstPersonTurret")
    }
}
exports.FirstPersonTurretView = FirstPersonTurretView;
//# sourceMappingURL=FirstPersonTurretView.js.map
