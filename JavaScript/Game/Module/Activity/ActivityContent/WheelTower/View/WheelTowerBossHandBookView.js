"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossHandBookView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    WheelTowerBossAttrItem_1 = require("../Component/HandBook/WheelTowerBossAttrItem"),
    WheelTowerBossHandBookBuffItem_1 = require("../Component/HandBook/WheelTowerBossHandBookBuffItem"),
    WheelTowerBossHandBookModeItem_1 = require("../Component/HandBook/WheelTowerBossHandBookModeItem"),
    WheelTowerBossHandBookTitleItem_1 = require("../Component/HandBook/WheelTowerBossHandBookTitleItem");
class WheelTowerBossHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.rYg = void 0, this.oYg = void 0, this.RA_ = void 0, this.nYg = void 0, this.sYg = void 0, this.aYg = void 0, this.Xva = void 0, this.cdC = !1, this.PfC = !1, this.UXf = !0, this.TyC = [], this.RyC = [], this.LyC = [], this.wyC = [], this.byC = 0, this.nEC = 0, this.fTC = -1, this.c8e = () => {
            var t = new WheelTowerBossHandBookTitleItem_1.WheelTowerBossHandBookTitleItem;
            return t.OnClickToggleBack = this.hYg, t
        }, this.lYg = () => {
            var t = new WheelTowerBossHandBookModeItem_1.WheelTowerBossHandBookModeItem;
            return t.OnClickToggleBack = this._Yg, t
        }, this.gDo = () => new WheelTowerBossHandBookBuffItem_1.WheelTowerBossHandBookBuffItem, this.hYg = (t, e) => {
            t && (this.sYg && this.sYg.SetToggleState(0), this.sYg = e, this.sYg.SetToggleState(1), this.byC = t.MonsterId, this.uYg(t), this.PyC(t.MonsterId), this.PfC && !this.UXf || (this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequence("Switch", !0)), this.PfC = !1, this.UXf = !1)
        }, this._Yg = (t, e, i) => {
            this.aYg && this.aYg.SetToggleState(0), this.aYg = e, this.aYg.SetToggleState(1), i && (this.AyC(t), this.GetItem(9)?.SetUIActive(t), this.GetItem(10)?.SetUIActive(!t), this.cdC = t, this.PfC = !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.OpenParam,
            t = (t && (this.cdC = t.IsEndless, this.byC = t.BossId, this.nEC = t.BossRound, this.fTC = t.TeamRound), this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.rYg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(3).GetOwner(), this.c8e), this.oYg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this.lYg, this.GetItem(6).GetOwner()), this.RA_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.gDo, this.GetItem(8).GetOwner()), this.nYg = new WheelTowerBossAttrItem_1.WheelTowerBossAttrItem, await Promise.all([this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.nYg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())]), this.DyC(), this.oYg.RefreshByData([!1, !0], () => {
                this.oYg.SelectGridProxy(this.cdC ? 1 : 0, !0)
            }), this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.GetScrollViewWithScrollbar(7).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()));
        this.Xva = t
    }
    UyC(t, i) {
        t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetLevelRecord(t), t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigListByLevelId(t.gG_);
        const s = [],
            o = [];
        if (t) {
            let e = 0;
            t.forEach(t => {
                e = Math.max(e, t.Round)
            });
            const h = i > e ? e : i;
            t.forEach(t => {
                t.Round === h && (s.push(t.Id), o.push(t.MonsterId))
            })
        }
        return [s, o]
    }
    DyC() {
        var t = this.UyC(!1, 1);
        this.TyC = t[0], this.LyC = t[1];
        t = ModelManager_1.ModelManager.WheelTowerModel.GetLastBossInfo(!0).UJ_, t = 0 !== this.nEC ? this.nEC : t, t = Math.max(1, t), t = this.UyC(!0, t);
        this.RyC = t[0], this.wyC = t[1]
    }
    AyC(t) {
        var e = t ? this.RyC : this.TyC;
        let i = (t ? this.wyC : this.LyC).indexOf(this.byC); - 1 === i && (i = 0), this.rYg.RefreshByData(e, !0, () => {
            this.rYg.SelectGridProxy(i, !0)
        })
    }
    PyC(t) {
        var e = [];
        this.LyC.includes(t) && e.push(!1), this.wyC.includes(t) && e.push(!0);
        let i = e.indexOf(this.cdC); - 1 === i && (i = 0), this.oYg.RefreshByData(e, () => {
            this.oYg.SelectGridProxy(i, !1)
        })
    }
    uYg(t) {
        var e = {
                AttrName: t.Name,
                AttrLevel: t.MonsterLevel,
                ElementId: t.ElementId,
                TagIdList: t.TagIdList
            },
            e = (this.nYg.Refresh(e), ModelManager_1.ModelManager.WheelTowerModel),
            i = e.GetLastChallengeRound(this.cdC),
            i = -1 !== this.fTC ? this.fTC : i;
        const s = e.GetBossInfoByRound(i, this.cdC);
        e = t.HandBookBuff;
        const o = [];
        e.forEach((t, e) => {
            t = {
                Round: e,
                BuffIdList: t.ArrayInt,
                IsActivate: s.UJ_ >= e
            };
            o.push(t)
        }), this.RA_.RefreshByData(o, () => {
            this.Xva?.Play()
        }), this.SetTextureByPath(t.MonsterPortrait, this.GetTexture(1))
    }
}
exports.WheelTowerBossHandBookView = WheelTowerBossHandBookView;
//# sourceMappingURL=WheelTowerBossHandBookView.js.map