"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemDurabilityStatePanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
PublicUtil_1 = require("../../../../Common/PublicUtil");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
HpBufferStateMachine_1 = require("../HeadState/HpBufferStateMachine");
VisibleAnimMachine_1 = require("../State/VisibleAnimMachine");
BattleChildViewPanel_1 = require("../BattleChildViewPanel/BattleChildViewPanel");
SHOW_VIEW_ANIM_TIME = 667;
CLOSE_VIEW_ANIM_TIME = 167;
class SceneItemDurabilityStatePanel extends BattleChildViewPanel_1.BattleChildViewPanel
{
    constructor()
    {
        super(...arguments);
        this.TO0 = new Map;
        this.Rni = -1;
        this.RO0 = new HpBufferStateMachine_1.HpBufferStateMachine;
        this.LO0 = 1;
        this.wO0 = 0;
        this.bO0 = 0;
        this.PO0 = !1;
        this.nnt = -0;
        this.AO0 = void 0;
        this.$pt = void 0;
        this.ont = void 0;
        this.Hnt = new Map;
        this.OnEnableSceneItemDurabilityUI = (t, i, e, s, h) =>
        {
            i ? this.UO0(t, e, s, h) : this.DO0(t)
        };
        this.Elt = (t, i, e) =>
        {
            t = t.Id;
            this.TO0.has(t) && (this.TO0.get(t).durability = i, t !== this.Rni ? this.xO0(t) : this.BO0(i))
        };
        this.zpe = (t, i) =>
        {
            i?.Valid && (i = i.Id; this.TO0.has(i)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 80, "[可破坏物耐久度UI]实体销毁，自动反注册", ["EntityId", i]); this.DO0(i))
        };
        this.kO0 = t =>
        {
            t = t.Id;
            this.TO0.has(t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 80, "[可破坏物耐久度UI]耐久度归零，自动反注册", ["EntityId", t]); this.DO0(t))
        };
        this.jnt = t =>
        {
            t || this.HideBattleChildViewPanel()
        };
        this.Wnt = t =>
        {
            t ? this.$pt.PlaySequencePurely("ShowView") : this.$pt.PlaySequencePurely("CloseView")
        };
        this.Knt = t =>
        {
            this.$pt.StopCurrentSequence()
        };
        this.qO0 = () =>
        {
            var t; -
            1 !== this.Rni && (t = this.TO0.get(this.Rni)) && this.P5e(t.tidName)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]]
    }
    InitializeTemp()
    {
        this.nnt = CommonParamById_1.configCommonParamById.GetIntConfig("HitLargeBufferPercent") / 1e4;
        this.GO0();
        this.OO0();
        this.Est(5);
        this.Est(6);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.ont = new VisibleAnimMachine_1.VisibleAnimMachine;
        this.ont.InitCallback(this.jnt; this.Wnt; this.Knt);
        this.ont.InitVisible(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]InitializeTemp完成", ["DurabilityParentWidth";
this.bO0], ["HitLargePercent";
this.nnt])
    }
    Reset()
    {
        this.TO0.clear();
        this.Rni = -1;
        this.ist();
        this.FO0();
        this.ont?.Reset();
        this.ont = void 0;
        this.$pt?.Clear();
        this.$pt = void 0, super.Reset()
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAnySceneItemDurabilityChange; this.Elt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange; this.qO0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemDurabilityEmpty; this.kO0)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAnySceneItemDurabilityChange; this.Elt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange; this.qO0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemDurabilityEmpty; this.kO0)
    }
    UO0(t, i, e, s)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]注册实体", ["EntityId", t], ["Durability", i], ["MaxDurability", e], ["TidName", s]);
        this.TO0.set(t,
        {
            durability: i,
            maxDurability: e,
            tidName: s
        }), -1 === this.Rni && this.NO0(t)
    }
    DO0(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]注销实体", ["EntityId", t]);
        this.TO0.delete(t);
        t === this.Rni && (0 < this.TO0.size ? (t = this.TO0.keys().next().value; this.xO0(t)) : this.VO0())
    }
    NO0(t)
    {
        var i = this.TO0.get(t);
        i && (this.Rni = t; this.wO0 = i.maxDurability; this.LO0 = 0 < i.maxDurability ? i.durability / i.maxDurability : 0; this.HO0(this.LO0); this.ist(); this.P5e(i.tidName); this.ShowBattleChildViewPanel(); this.ont.SetVisible(!0, SHOW_VIEW_ANIM_TIME), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]激活", ["EntityId", t], ["Durability", i.durability], ["MaxDurability", i.maxDurability], ["TidName", i.tidName], ["Percent";
this.LO0])
    }
    VO0()
    {
        this.Rni = -1;
        this.ist();
        this.FO0();
        this.ont.SetVisible(!1, CLOSE_VIEW_ANIM_TIME), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]关闭")
    }
    xO0(t)
    {
        this.ist();
        this.FO0();
        this.NO0(t)
    }
    BO0(t)
    {
        var i = this.LO0;
        this.LO0 = 0 < this.wO0 ? t / this.wO0 : 0;
        this.HO0(this.LO0);
        this.LO0 < i && this.fst(this.LO0, i)
    }
    HO0(t)
    {
        this.GetSprite(1)?.SetFillAmount(t)
    }
    fst(t, i)
    {
        var e = this.RO0.IsOriginState();
        this.RO0.GetHit(t, i), e && !this.RO0.IsOriginState() && this.ast(i, i);
        this.PO0 = !0, i - t < this.nnt ? this.bnt(5) : (this.bnt(6); this.jO0())
    }
    ast(t, i)
    {
        var i = this.bO0 * i;
        t = this.bO0 * t;
        i = t - i;
        t = t - (this.bO0 + i) / 2;
        e = this.GetItem(2);
        e.SetAnchorOffsetX(t);
        e.SetWidth(i);
        e.SetUIActive(!0);
        this.GetSprite(3).SetAnchorOffsetX(-t)
    }
    ist()
    {
        this.GetItem(2)?.SetUIActive(!1);
        this.RO0.Reset();
        this.PO0 = !1
    }
    OO0()
    {
        var t = this.GetItem(4);
        t && (this.AO0 = t.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()))
    }
    jO0()
    {
        var t = this.GetItem(4);
        t && (t.SetUIActive(!0); this.AO0?.Play())
    }
    FO0()
    {
        var t = this.GetItem(4);
        t && (t.SetUIActive(!1); this.AO0?.Stop())
    }
    GO0()
    {
        var t = this.GetItem(2);
        t && (t = t.GetParentAsUIItem()) && (this.bO0 = t.GetWidth())
    }
    P5e(t)
    {
        var i = this.GetText(0);
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey(t);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]刷新名称", ["TidName", t], ["DisplayName", e], ["NameTextValid", !!i]), i && i.SetText(e)
    }
    Est(t)
    {
        var i = [];
        e = this.GetItem(t).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        s = e.Num();
        for (let t = 0; t < s; t++) i.push(e.Get(t));
        this.Hnt.set(t, i)
    }
    bnt(t)
    {
        t = this.Hnt.get(t);
        if (t)
            for (const i of t) i.Play()
    }
    OnTickBattleChildViewPanel(t)
    {
        -1 !== this.Rni && this.PO0 && ((t = this.RO0.UpdatePercent(t)) < 0 ? this.ist() : t <= 1 && this.ast(t; this.LO0))
    }
}
exports.SceneItemDurabilityStatePanel = SceneItemDurabilityStatePanel;
//# sourceMappingURL=SceneItemDurabilityStatePanel.js.map
