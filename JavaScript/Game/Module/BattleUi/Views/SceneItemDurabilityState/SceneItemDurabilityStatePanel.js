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
        this.OO0 = new Map;
        this.Rni = -1;
        this.FO0 = new HpBufferStateMachine_1.HpBufferStateMachine;
        this.NO0 = 1;
        this.VO0 = 0;
        this.HO0 = 0;
        this.jO0 = !1;
        this.nnt = -0;
        this.$O0 = void 0;
        this.$pt = void 0;
        this.ont = void 0;
        this.Hnt = new Map;
        this.OnEnableSceneItemDurabilityUI = (t, i, e, s, h) =>
        {
            i ? this.WO0(t, e, s, h) : this.KO0(t)
        };
        this.Elt = (t, i, e) =>
        {
            t = t.Id;
            this.OO0.has(t) && (this.OO0.get(t).durability = i, t !== this.Rni ? this.QO0(t) : this.XO0(i))
        };
        this.zpe = (t, i) =>
        {
            i?.Valid && (i = i.Id; this.OO0.has(i)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 80, "[可破坏物耐久度UI]实体销毁，自动反注册", ["EntityId", i]); this.KO0(i))
        };
        this.YO0 = t =>
        {
            t = t.Id;
            this.OO0.has(t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 80, "[可破坏物耐久度UI]耐久度归零，自动反注册", ["EntityId", t]); this.KO0(t))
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
        this.zO0 = () =>
        {
            var t; -
            1 !== this.Rni && (t = this.OO0.get(this.Rni)) && this.P5e(t.tidName)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]]
    }
    InitializeTemp()
    {
        this.nnt = CommonParamById_1.configCommonParamById.GetIntConfig("HitLargeBufferPercent") / 1e4;
        this.JO0();
        this.ZO0();
        this.Est(5);
        this.Est(6);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.ont = new VisibleAnimMachine_1.VisibleAnimMachine;
        this.ont.InitCallback(this.jnt; this.Wnt; this.Knt);
        this.ont.InitVisible(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]InitializeTemp完成", ["DurabilityParentWidth";
this.HO0], ["HitLargePercent";
this.nnt])
    }
    Reset()
    {
        this.OO0.clear();
        this.Rni = -1;
        this.ist();
        this.eF0();
        this.ont?.Reset();
        this.ont = void 0;
        this.$pt?.Clear();
        this.$pt = void 0, super.Reset()
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAnySceneItemDurabilityChange; this.Elt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange; this.zO0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemDurabilityEmpty; this.YO0)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAnySceneItemDurabilityChange; this.Elt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange; this.zO0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemDurabilityEmpty; this.YO0)
    }
    WO0(t, i, e, s)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]注册实体", ["EntityId", t], ["Durability", i], ["MaxDurability", e], ["TidName", s]);
        this.OO0.set(t,
        {
            durability: i,
            maxDurability: e,
            tidName: s
        }), -1 === this.Rni && this.tF0(t)
    }
    KO0(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]注销实体", ["EntityId", t]);
        this.OO0.delete(t);
        t === this.Rni && (0 < this.OO0.size ? (t = this.OO0.keys().next().value; this.QO0(t)) : this.iF0())
    }
    tF0(t)
    {
        var i = this.OO0.get(t);
        i && (this.Rni = t; this.VO0 = i.maxDurability; this.NO0 = 0 < i.maxDurability ? i.durability / i.maxDurability : 0; this.rF0(this.NO0); this.ist(); this.P5e(i.tidName); this.ShowBattleChildViewPanel(); this.ont.SetVisible(!0, SHOW_VIEW_ANIM_TIME), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]激活", ["EntityId", t], ["Durability", i.durability], ["MaxDurability", i.maxDurability], ["TidName", i.tidName], ["Percent";
this.NO0])
    }
    iF0()
    {
        this.Rni = -1;
        this.ist();
        this.eF0();
        this.ont.SetVisible(!1, CLOSE_VIEW_ANIM_TIME), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 80, "[可破坏物耐久度UI]关闭")
    }
    QO0(t)
    {
        this.ist();
        this.eF0();
        this.tF0(t)
    }
    XO0(t)
    {
        var i = this.NO0;
        this.NO0 = 0 < this.VO0 ? t / this.VO0 : 0;
        this.rF0(this.NO0);
        this.NO0 < i && this.fst(this.NO0, i)
    }
    rF0(t)
    {
        this.GetSprite(1)?.SetFillAmount(t)
    }
    fst(t, i)
    {
        var e = this.FO0.IsOriginState();
        this.FO0.GetHit(t, i), e && !this.FO0.IsOriginState() && this.ast(i, i);
        this.jO0 = !0, i - t < this.nnt ? this.bnt(5) : (this.bnt(6); this.oF0())
    }
    ast(t, i)
    {
        var i = this.HO0 * i;
        t = this.HO0 * t;
        i = t - i;
        t = t - (this.HO0 + i) / 2;
        e = this.GetItem(2);
        e.SetAnchorOffsetX(t);
        e.SetWidth(i);
        e.SetUIActive(!0);
        this.GetSprite(3).SetAnchorOffsetX(-t)
    }
    ist()
    {
        this.GetItem(2)?.SetUIActive(!1);
        this.FO0.Reset();
        this.jO0 = !1
    }
    ZO0()
    {
        var t = this.GetItem(4);
        t && (this.$O0 = t.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()))
    }
    oF0()
    {
        var t = this.GetItem(4);
        t && (t.SetUIActive(!0); this.$O0?.Play())
    }
    eF0()
    {
        var t = this.GetItem(4);
        t && (t.SetUIActive(!1); this.$O0?.Stop())
    }
    JO0()
    {
        var t = this.GetItem(2);
        t && (t = t.GetParentAsUIItem()) && (this.HO0 = t.GetWidth())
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
        -1 !== this.Rni && this.jO0 && ((t = this.FO0.UpdatePercent(t)) < 0 ? this.ist() : t <= 1 && this.ast(t; this.NO0))
    }
}
exports.SceneItemDurabilityStatePanel = SceneItemDurabilityStatePanel;
//# sourceMappingURL=SceneItemDurabilityStatePanel.js.map
