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
        super(...arguments), this.Qyi = void 0, this.WYg = void 0, this.KYg = void 0, this.RA_ = void 0, this.QYg = void 0, this.XYg = void 0, this.YYg = void 0, this.Xva = void 0, this.JgC = !1, this._vC = !1, this.UXf = !0, this.cAC = [], this.dAC = [], this.mAC = [], this.gAC = [], this.fAC = 0, this.GBC = 0, this.YHC = -1, this.c8e = () => {
            var t = new WheelTowerBossHandBookTitleItem_1.WheelTowerBossHandBookTitleItem;
            return t.OnClickToggleBack = this.JYg, t
        }, this.zYg = () => {
            var t = new WheelTowerBossHandBookModeItem_1.WheelTowerBossHandBookModeItem;
            return t.OnClickToggleBack = this.ZYg, t
        }, this.gDo = () => new WheelTowerBossHandBookBuffItem_1.WheelTowerBossHandBookBuffItem, this.JYg = (t, e) => {
            t && (this.XYg && this.XYg.SetToggleState(0), this.XYg = e, this.XYg.SetToggleState(1), this.fAC = t.MonsterId, this.eJg(t), this.CAC(t.MonsterId), this._vC && !this.UXf || (this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequence("Switch", !0)), this._vC = !1, this.UXf = !1)
        }, this.ZYg = (t, e, i) => {
            this.YYg && this.YYg.SetToggleState(0), this.YYg = e, this.YYg.SetToggleState(1), i && (this.pAC(t), this.GetItem(9)?.SetUIActive(t), this.GetItem(10)?.SetUIActive(!t), this.JgC = t, this._vC = !0)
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
            t = (t && (this.JgC = t.IsEndless, this.fAC = t.BossId, this.GBC = t.BossRound, this.YHC = t.TeamRound), this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.WYg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(3).GetOwner(), this.c8e), this.KYg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this.zYg, this.GetItem(6).GetOwner()), this.RA_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.gDo, this.GetItem(8).GetOwner()), this.QYg = new WheelTowerBossAttrItem_1.WheelTowerBossAttrItem, await Promise.all([this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.QYg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())]), this.vAC(), this.KYg.RefreshByData([!1, !0], () => {
                this.KYg.SelectGridProxy(this.JgC ? 1 : 0, !0)
            }), this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.GetScrollViewWithScrollbar(7).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()));
        this.Xva = t
    }
    yAC(t, i) {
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
    vAC() {
        var t = this.yAC(!1, 1);
        this.cAC = t[0], this.mAC = t[1];
        t = ModelManager_1.ModelManager.WheelTowerModel.GetLastBossInfo(!0).UJ_, t = 0 !== this.GBC ? this.GBC : t, t = Math.max(1, t), t = this.yAC(!0, t);
        this.dAC = t[0], this.gAC = t[1]
    }
    pAC(t) {
        var e = t ? this.dAC : this.cAC;
        let i = (t ? this.gAC : this.mAC).indexOf(this.fAC); - 1 === i && (i = 0), this.WYg.RefreshByData(e, !0, () => {
            this.WYg.SelectGridProxy(i, !0)
        })
    }
    CAC(t) {
        var e = [];
        this.mAC.includes(t) && e.push(!1), this.gAC.includes(t) && e.push(!0);
        let i = e.indexOf(this.JgC); - 1 === i && (i = 0), this.KYg.RefreshByData(e, () => {
            this.KYg.SelectGridProxy(i, !1)
        })
    }
    eJg(t) {
        var e = {
                AttrName: t.Name,
                AttrLevel: t.MonsterLevel,
                ElementId: t.ElementId,
                TagIdList: t.TagIdList
            },
            e = (this.QYg.Refresh(e), ModelManager_1.ModelManager.WheelTowerModel),
            i = e.GetLastChallengeRound(this.JgC),
            i = -1 !== this.YHC ? this.YHC : i;
        const s = e.GetBossInfoByRound(i, this.JgC);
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