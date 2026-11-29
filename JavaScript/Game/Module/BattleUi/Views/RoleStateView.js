"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleStateView = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
BattleVisibleChildView_1 = require("./BattleChildView/BattleVisibleChildView");
MotorcycleShieldItem_1 = require("./Motorcycle/MotorcycleShieldItem");
LOW_HP_PERCENT = .2;
class RoleStateView extends BattleVisibleChildView_1.BattleVisibleChildView
{
    constructor()
    {
        super(...arguments);
        this.Wst = void 0;
        this.E0 = void 0;
        this.$te = void 0;
        this.l1t = void 0;
        this.AdS = void 0;
        this.cmt = void 0;
        this.snt = -1;
        this.j1t = 0;
        this.W1t = 0;
        this.K1t = -1;
        this.Xrt = 0;
        this.mmt = void 0;
        this.dmt = new UE.Margin;
        this.Cmt = 0;
        this.gmt = void 0;
        this.fmt = !1;
        this.oKu = 0;
        this.hlf = void 0;
        this.u$e = t =>
        {
            t === this.E0 && this.RefreshHpAndShield(!0)
        };
        this.hXe = t =>
        {
            t === this.E0 && (this.RefreshHpAndShield(!0); this.UdS(); this.SetNiagaraActive(!0))
        };
        this.DdS = (t, i, e) =>
        {
            t === this.E0 && this.UdS()
        };
        this.m2 = t =>
        {
            t === this.E0 && this.pmt()
        };
        this.vmt = () =>
        {
            this.pmt();
            this.RefreshHpAndShield()
        };
        this.Wef = () =>
        {
            this.llf()
        };
        this.pmt = () =>
        {
            var t, i;
            this.IsValid() && (t = this.GetText(2), 2 !== this.Wst.RoleConfig?.RoleType && (i = this.$te) ? (i = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Lv), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "LevelShowNew", i)) : t.SetText(""))
        };
        this.eTf = () =>
        {
            this.gst(this.oKu)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UINiagara], [7, UE.UIText], [8, UE.UIItem], [11, UE.UIItem], [12, UE.UISprite]]
    }
    Initialize(t)
    {
        super.Initialize(t);
        this.InitChildType(46);
        this.Xrt = CommonParamById_1.configCommonParamById.GetIntConfig("PlayerHPAttenuateBufferSpeed");
        this.mmt = this.GetItem(8).GetOwner().GetComponentByClass(UE.LGUICanvas.StaticClass());
        this.Cmt = this.GetText(1).GetWidth();
        this.gmt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetSprite(5));
        this.Ore()
    }
    OnBeforeDestroy()
    {
        this.Refresh(void 0);
        this.hlf && (this.hlf.ExistShieldChanged = void 0; this.hlf.Destroy(); this.hlf = void 0)
    }
    Reset()
    {
        this.kre(), super.Reset()
    }
    Refresh(t)
    {
        t ? (this.Wst = t; this.E0 = t?.EntityHandle?.Id; this.$te = t.AttributeComponent; this.l1t = t?.EntityHandle?.Entity?.GetComponent(84); this.AdS = t?.EntityHandle?.Entity?.GetComponent(395); this.RefreshRoleState()) : (this.Wst = void 0; this.E0 = void 0; this.$te = void 0; this.l1t = void 0; this.AdS = void 0; this.Mmt())
    }
    IsValid()
    {
        return void 0 !== this.Wst?.EntityHandle
    }
    GetEntityId()
    {
        return this.E0
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiHealthChanged; this.hXe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiShieldChanged; this.u$e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiVirtualHpChanged; this.DdS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiLevelChanged; this.m2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange; this.vmt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.Wef)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiHealthChanged; this.hXe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiShieldChanged; this.u$e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiVirtualHpChanged; this.DdS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiLevelChanged; this.m2), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange; this.vmt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.Wef)
    }
    Tick(t)
    {
        this.nmt(t);
        this.hlf?.Tick(t)
    }
    Mmt()
    {
        TimerSystem_1.TimerSystem.Has(this.cmt) && TimerSystem_1.TimerSystem.Remove(this.cmt);
        this.ist();
        this.cmt = void 0;
        this.SetVisible(1, !1)
    }
    nmt(t)
    {
        var i; -
        1 === this.K1t || (this.K1t >= this.Xrt && this.ist(); this.j1t >= this.W1t) || (i = this.K1t / this.Xrt; i = MathUtils_1.MathUtils.Lerp(this.W1t; this.j1t, i); this.ast(i); this.K1t = this.K1t + t)
    }
    SetNiagaraActive(t)
    {
        var i = this.GetUiNiagara(6);
        i.SetUIActive(t), t ? (i.SetNiagaraVarFloat("Dissolve"; this.snt), i.ActivateSystem(!0)) : i.DeactivateSystem()
    }
    RefreshRoleState()
    {
        this.IsValid() && (this.ist(); this.RefreshHpAndShield(); this.UdS(); this.pmt(); this.llf(); this.SetVisible(1, !0))
    }
    RefreshHpAndShield(t = !1)
    {
        var i, e, s, h;
        this.IsValid() && (i = this.$te) && (h = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life); i = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n); s = this.l1t.ShieldTotal; e = h / i; s = Math.min(s / i, 1); h = Math.ceil(h) + "/" + Math.ceil(i); this.dmt.Right = -(1 - e) * this.Cmt; this.mmt.SetRectClipOffset(this.dmt); this.GetText(1).SetText(h); this.GetText(7).SetText(h); this.Cst(e); this.gst(s), t ? this.fst() : this.ist(); this.snt = e)
    }
    UdS()
    {
        var t, i, e;
        s = this.GetSprite(12);
        s && (e = this.$te; i = this.AdS, e && i && (t = e.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n); e = e.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life); i = i.GetValue(Protocol_1.Aki.Protocol.nVy.Proto_CVT_VirtualHp); e = 0 < t ? MathUtils_1.MathUtils.Clamp((e + i) / t, 0, 1) : 0; this.snt < e) && 0 < e ? (s.SetFillAmount(e); s.SetUIActive(!0)) : s.SetUIActive(!1))
    }
    fst()
    {
        var t;
        i = this.$te;
        i && (i = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life) / i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n), (t = this.snt) <= i || (this.j1t = i; this.W1t = t; this.K1t = 0))
    }
    ast(t)
    {
        var i = this.GetSprite(4);
        i.SetFillAmount(t);
        i.SetUIActive(!0)
    }
    ist()
    {
        this.GetSprite(4).SetUIActive(!1);
        this.j1t = 0;
        this.W1t = 0;
        this.K1t = -1
    }
    Cst(t)
    {
        this.Emt(t);
        var i = this.GetSprite(3);
        e = this.GetSprite(0);
        i.bIsUIActive && i.SetFillAmount(t), e.bIsUIActive && e.SetFillAmount(t)
    }
    Emt(t)
    {
        var i = this.GetSprite(3);
        e = this.GetSprite(0);
        t <= LOW_HP_PERCENT ? (i.SetUIActive(!0); e.SetUIActive(!1)) : (i.SetUIActive(!1); e.SetUIActive(!0))
    }
    gst(t)
    {
        this.oKu = t;
        var i = this.GetSprite(5);
        let e = !1;
        e = !this.hlf?.ExistShield && 0 < t;
        i.SetUIActive(e);
        this.fmt !== e && (this.fmt = e) && this.gmt.PlayLevelSequenceByName("Start"), e && i.SetFillAmount(t)
    }
    llf()
    {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? this.hlf || (this.hlf = new MotorcycleShieldItem_1.MotorcycleShieldItem; this.hlf.ExistShieldChanged = this.eTf; this.hlf.CreateThenShowByResourceIdAsync("UiItem_MotorcycleShieldBar"; this.GetRootItem())) : this.hlf && (this.hlf.ExistShieldChanged = void 0; this.hlf.Destroy(); this.hlf = void 0; this.eTf())
    }
}
exports.RoleStateView = RoleStateView;
//# sourceMappingURL=RoleStateView.js.map
