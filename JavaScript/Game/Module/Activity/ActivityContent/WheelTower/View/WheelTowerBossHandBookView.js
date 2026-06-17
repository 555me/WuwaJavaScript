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
        super(...arguments), this.Qyi = void 0, this.izg = void 0, this.rzg = void 0, this.RA_ = void 0, this
            .ozg = void 0, this.nzg = void 0, this.szg = void 0, this.Xva = void 0, this.EpC = !1, this.KMC = !
            1, this.UXf = !0, this.fBC = [], this.CBC = [], this.pBC = [], this.vBC = [], this.yBC = 0, this
            .hFC = 0, this.XXC = -1, this.c8e = () => {
                var t = new WheelTowerBossHandBookTitleItem_1.WheelTowerBossHandBookTitleItem;
                return t.OnClickToggleBack = this.azg, t
            }, this.hzg = () => {
                var t = new WheelTowerBossHandBookModeItem_1.WheelTowerBossHandBookModeItem;
                return t.OnClickToggleBack = this.lzg, t
            }, this.gDo = () => new WheelTowerBossHandBookBuffItem_1.WheelTowerBossHandBookBuffItem, this.azg =
            (t, e) => {
                t && (this.nzg && this.nzg.SetToggleState(0), this.nzg = e, this.nzg.SetToggleState(1), this
                    .yBC = t.MonsterId, this._zg(t), this.SBC(t.MonsterId), this.KMC && !this.UXf || (this
                        .UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequence(
                            "Switch", !0)), this.KMC = !1, this.UXf = !1)
            }, this.lzg = (t, e, i) => {
                this.szg && this.szg.SetToggleState(0), this.szg = e, this.szg.SetToggleState(1), i && (this
                    .MBC(t), this.GetItem(9)
                    ?.SetUIActive(t), this.GetItem(10)
                    ?.SetUIActive(!t), this.EpC = t, this.KMC = !0)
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
            t = (t && (this.EpC = t.IsEndless, this.yBC = t.BossId, this.hFC = t.BossRound, this.XXC = t
                    .TeamRound), this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.izg =
                new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(3)
                    .GetOwner(), this.c8e), this.rzg = new GenericLayout_1.GenericLayout(this
                    .GetHorizontalLayout(5), this.hzg, this.GetItem(6)
                    .GetOwner()), this.RA_ = new GenericScrollViewNew_1.GenericScrollViewNew(this
                    .GetScrollViewWithScrollbar(7), this.gDo, this.GetItem(8)
                    .GetOwner()), this.ozg = new WheelTowerBossAttrItem_1.WheelTowerBossAttrItem, await Promise
                .all([this.Qyi.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.ozg.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())]), this.EBC(), this.rzg.RefreshByData([!1, !0], () => {
                    this.rzg.SelectGridProxy(this.EpC ? 1 : 0, !0)
                }), this.Qyi.SetCloseCallBack(() => {
                    this.CloseMe()
                }), this.GetScrollViewWithScrollbar(7)
                .Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()));
        this.Xva = t
    }
    IBC(t, i) {
        t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetLevelRecord(t), t = ConfigManager_1
            .ConfigManager.WheelTowerConfig.GetWaveConfigListByLevelId(t.gG_);
        const s = [],
            o = [];
        if (t) {
            let e = 0;
            t.forEach(t => {
                e = Math.max(e, t.Round)
            });
            const h = i > e ? e : i;
            t.forEach(t => {
                t.IsShowInView && t.Round === h && (s.push(t.Id), o.push(t.MonsterId))
            })
        }
        return [s, o]
    }
    EBC() {
        var t = this.IBC(!1, 1);
        this.fBC = t[0], this.pBC = t[1];
        t = ModelManager_1.ModelManager.WheelTowerModel.GetLastBossInfo(!0)
            .UJ_, t = 0 !== this.hFC ? this.hFC : t, t = Math.max(1, t), t = this.IBC(!0, t);
        this.CBC = t[0], this.vBC = t[1]
    }
    MBC(t) {
        var e = t ? this.CBC : this.fBC;
        let i = (t ? this.vBC : this.pBC)
            .indexOf(this.yBC); - 1 === i && (i = 0), this.izg.RefreshByData(e, !0, () => {
            this.izg.SelectGridProxy(i, !0)
        })
    }
    SBC(t) {
        var e = [];
        this.pBC.includes(t) && e.push(!1), this.vBC.includes(t) && e.push(!0);
        let i = e.indexOf(this.EpC); - 1 === i && (i = 0), this.rzg.RefreshByData(e, () => {
            this.rzg.SelectGridProxy(i, !1)
        })
    }
    _zg(t) {
        var e = {
                AttrName: t.Name,
                AttrLevel: t.MonsterLevel,
                ElementId: t.ElementId,
                TagIdList: t.TagIdList
            },
            e = (this.ozg.Refresh(e), ModelManager_1.ModelManager.WheelTowerModel),
            i = e.GetLastChallengeRound(this.EpC),
            i = -1 !== this.XXC ? this.XXC : i;
        const s = e.GetBossInfoByRound(i, this.EpC);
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
