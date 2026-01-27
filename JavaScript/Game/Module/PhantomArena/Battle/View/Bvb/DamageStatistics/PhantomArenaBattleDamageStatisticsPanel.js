"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleDamageStatisticsPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer"),
    LguiIntTween_1 = require("../../../../../Util/Lgui/LguiIntTween"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PhantomArenaBattleDamageStatisticsItem_1 = require("./PhantomArenaBattleDamageStatisticsItem"),
    LIMIT_MIN_NUM = 3,
    LIMIT_DAMAGE_RATE = .01,
    ITEM_HEIGHT_INTERVAL = 12,
    TWEEN_DURATION = .3;
class PhantomArenaBattleDamageStatisticsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SelectRankType = 0, this.Sequence = void 0, this.LayoutItemMap = new Map, this.GridItemHeight = 0, this.OriginalHeight = 0, this.AllDamage = 0, this.AllInjury = 0, this.DamageDataMap = new Map, this.IsNotifyValueChange = !1, this.LerpCurve = void 0, this.DefaultOffsetY = 0, this.HeightTween = void 0, this.ContentItem = void 0, this.vK1 = t => {
            "Close" === t && this.GetItem(2).SetUIActive(!1)
        }, this.o3m = () => 1 !== this.SelectRankType, this.n3m = () => 2 !== this.SelectRankType, this.s3m = t => {
            1 === t && (this.SelectRankType = 1, this.GetExtendToggle(1).SetToggleStateForce(0), this.Dke())
        }, this.a3m = t => {
            1 === t && (this.SelectRankType = 2, this.GetExtendToggle(0).SetToggleStateForce(0), this.Dke())
        }, this.h3m = t => {
            var i = this.GetItem(3).Height;
            let s = 0;
            s = 1 === t ? this.OriginalHeight + (this.GridItemHeight + ITEM_HEIGHT_INTERVAL) * (this.LayoutItemMap.size - 1) : this.OriginalHeight + (this.GridItemHeight + ITEM_HEIGHT_INTERVAL) * (LIMIT_MIN_NUM - 1), this.HeightTween.PlayTween(i, s, TWEEN_DURATION, this.LerpCurve)
        }, this.l3m = t => {
            1 === t ? (this.Sequence.StopSequenceByKey("Close", !1, !0), this.GetItem(2).SetUIActive(!0), this.Sequence.PlaySequence("Start")) : (this.Sequence.StopSequenceByKey("Start", !1, !0), this.Sequence.PlaySequence("Close"))
        }, this._3m = (t, i, s, e) => {
            2 === e ? (this.AllInjury += i, this.DamageDataMap.get(2).get(t).Damage += i) : 1 === e && (this.AllDamage += i, this.DamageDataMap.get(1).get(t).Damage += i), e !== this.SelectRankType || i / s <= LIMIT_DAMAGE_RATE || (this.IsNotifyValueChange = !0)
        }, this.u3m = () => 1 === this.SelectRankType ? this.AllDamage : this.AllInjury, this.c3m = t => {
            return (1 === this.SelectRankType ? this.DamageDataMap.get(1) : this.DamageDataMap.get(2)).get(t).Damage
        }, this.Hjm = t => {
            this.ContentItem.SetHeight(t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [0, this.s3m],
            [1, this.a3m],
            [5, this.h3m],
            [6, this.l3m]
        ]
    }
    async OnBeforeStartAsync() {
        await this.d3m(), await this.dAn()
    }
    OnStart() {
        this.jjm(), this.m3m(), this.Mqt(), this.f3m(), this.g3m()
    }
    OnBeforeDestroy() {
        this.Sequence.Clear(), this.HeightTween.Destroy()
    }
    Tick(t) {
        this.C3m()
    }
    jjm() {
        this.HeightTween = new LguiIntTween_1.LguiIntTween, this.HeightTween.BindUpdateTween(this.Hjm)
    }
    m3m() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence.BindOnEndSequenceEvent(this.vK1)
    }
    Mqt() {
        var t = this.GetExtendToggle(0),
            i = this.GetExtendToggle(1),
            t = (t.CanExecuteChange.Bind(this.o3m), i.CanExecuteChange.Bind(this.n3m), ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetAllEntityIdList());
        this.GetExtendToggle(5).RootUIComp.SetUIActive(t.length > LIMIT_MIN_NUM), this.GetExtendToggle(0).SetToggleState(1, !0)
    }
    f3m() {
        this.ContentItem = this.GetItem(3), this.OriginalHeight = this.ContentItem.Height, this.ContentItem.SetHeight(this.OriginalHeight + (this.GridItemHeight + ITEM_HEIGHT_INTERVAL) * (LIMIT_MIN_NUM - 1))
    }
    g3m() {
        this.GetItem(4).SetUIActive(!1)
    }
    async d3m() {
        const i = new CustomPromise_1.CustomPromise;
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("RacingBetsRankChangeCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
            this.LerpCurve = t, i.SetResult(void 0)
        }, 102, this.MemoryTag), await i.Promise
    }
    RT1() {
        var t = this.GetItem(4);
        return LguiUtil_1.LguiUtil.CopyItem(t, this.GetItem(3))
    }
    async dAn() {
        this.p3m(), this.AllDamage = 0, this.AllInjury = 0, this.DamageDataMap.clear();
        var i = new Map,
            s = new Map,
            e = (this.DamageDataMap.set(1, i), this.DamageDataMap.set(2, s), [...ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetPlayerEntityIdList(), ...ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetNpcEntityIdList()]),
            h = [];
        this.DefaultOffsetY = this.GetItem(4).GetAnchorOffsetY();
        for (let t = 0; t < e.length; t++) {
            var a = e[t],
                r = {
                    EntityId: a,
                    Damage: 0,
                    Count: t
                },
                r = (i.set(a, r), {
                    EntityId: a,
                    Damage: 0,
                    Count: t
                });
            s.set(a, r), h.push(this.v3m(a, t))
        }
        await Promise.all(h)
    }
    p3m() {
        this.GridItemHeight = this.GetItem(4).Height
    }
    C3m() {
        this.IsNotifyValueChange && (this.IsNotifyValueChange = !1, this.Dke())
    }
    Dke() {
        var t = this.DamageDataMap.get(this.SelectRankType),
            i = Array.from(t.values());
        i.sort((t, i) => i.Damage - t.Damage);
        for (let t = 0; t < i.length; t++) {
            var s = i[t],
                s = this.LayoutItemMap.get(s.EntityId),
                e = this.DefaultOffsetY - t * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL);
            s.RefreshOffsetY(e), s.RefreshCount()
        }
    }
    async v3m(t, i) {
        var s = this.RT1().GetOwner(),
            e = new PhantomArenaBattleDamageStatisticsItem_1.PhantomArenaBattleDamageStatisticsItem,
            s = (e.GetAllCount = this.u3m, e.GetCount = this.c3m, e.NotifyValueChange = this._3m, await e.CreateThenShowByActorAsync(s), this.DefaultOffsetY - i * (this.GridItemHeight + ITEM_HEIGHT_INTERVAL));
        e.Init(t, this.LerpCurve, s), this.LayoutItemMap.set(t, e)
    }
}
exports.PhantomArenaBattleDamageStatisticsPanel = PhantomArenaBattleDamageStatisticsPanel;
//# sourceMappingURL=PhantomArenaBattleDamageStatisticsPanel.js.map