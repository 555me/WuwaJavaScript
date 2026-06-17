"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdBuffSelectBdItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    TrapDefenseBtnTagTips_1 = require("./TrapDefenseBtnTagTips");
class TrapDefenseBdBuffSelectBdItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0, this.SequenceItem = void 0,
            this.IsUpStage = !1, this.Quality = 4, this.BtnTagTips = void 0, this.OnClickToggleSelf = () => {
                this.ClickCallBack?.(this.ItemData), this.GetSelfToggle()
                    .SetToggleState(0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickToggleSelf]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(15);
        this.BtnTagTips = new TrapDefenseBtnTagTips_1.TrapDefenseBtnTagTips, await this.BtnTagTips.Init(t)
    }
    OnStart() {
        this.SequenceItem = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {}
    UpdateDataBase(t) {
        this.ItemData = t;
        var s = this.GetTexture(3);
        this.SetTextureByPath(t.Config.IconSmall, s), this.GetText(4)
            ?.ShowTextNew(t.Config.Name)
    }
    Refresh(t) {
        this.UpdateDataBase(t), this.UpdateProgressValue(), this.U9u(), this.CheckBdActiveNewQuality(!0)
    }
    RefreshItem(t) {
        this.UpdateDataBase(t), this.UpdateProgressValue(), this.U9u(), this.CheckBdActiveNewQuality()
    }
    RefreshCheckProgress(t) {
        this.UpdateDataBase(t), this.CheckBdActiveNewQuality();
        var [t] = this.ItemData.PreAddedBuffIsActiveNewQuality(0);
        t ? (t = this.ItemData.GetCurrentActiveProgressNum() - 1, this.UpdateProgressValue(t, 1, -1)) : this
            .UpdateProgressValue(), this.U9u()
    }
    UpdateProgressValue(t, s, e) {
        var i = this.GetText(5),
            t = t ?? this.ItemData.GetCurrentActiveProgressNum(),
            s = s ?? (this.ItemData.PreAddedBdBuffData ? 1 : 0),
            i = (i.SetText(0 < s ? t + "+" + s : "" + t), this.ItemData.GetSumProgressForStageMode(e)),
            e = (this.GetText(6)
                ?.SetText("/" + i), 0 === i ? 0 : t / i),
            e = (this.GetSprite(8)
                ?.SetFillAmount(e), this.GetSprite(10)
                ?.SetFillAmount(e), 0 === i ? 0 : (t + s) / i);
        this.GetSprite(7)
            ?.SetFillAmount(e), this.GetSprite(9)
            ?.SetFillAmount(e), this.IsUpStage = 1 == e && 0 < s, this.IsUpStage ? this.SequenceItem
            ?.PlaySequencePurely("Loop") : this.SequenceItem?.StopSequenceByKey("Loop")
    }
    U9u() {
        var [t, s] = this.ItemData.PreAddedBuffIsActiveNewQuality(), e = t && this.IsUpStage;
        switch (this.Quality = s) {
            case 5:
                this.SetProgressShowStatePurple(!1), this.SetProgressShowStateGold(!0, !0);
                break;
            case 4:
                this.SetProgressShowStateGold(!e, !1, !0), this.SetProgressShowStatePurple(e, !0);
                break;
            default:
                this.SetProgressShowStateGold(!1), this.SetProgressShowStatePurple(!0, !1, !0)
        }
    }
    SetProgressShowStatePurple(t, s = !1, e = !1) {
        var i = this.GetSprite(8);
        i?.SetUIActive(t), i?.SetChangeColor(e, i.changeColor), this.GetItem(2)
            ?.SetUIActive(s), this.GetSprite(7)
            ?.SetUIActive(t), this.GetItem(11)
            ?.SetUIActive(t)
    }
    SetProgressShowStateGold(t, s = !1, e = !1) {
        var i = this.GetSprite(10);
        i?.SetUIActive(t), i?.SetChangeColor(e, i.changeColor), this.GetItem(1)
            ?.SetUIActive(s), this.GetSprite(9)
            ?.SetUIActive(t), this.GetItem(12)
            ?.SetUIActive(t)
    }
    GetSelfToggle() {
        return this.GetExtendToggle(0)
    }
    async CheckPlayUpStageEffect() {
        var t, s;
        this.IsUpStage && (this.ItemData.SetPreAddedBuff(void 0), this.RefreshItem(this.ItemData), s = !(t =
                4 === this.Quality) && 5 === this.Quality, this.GetItem(13)
            ?.SetUIActive(s), this.GetItem(14)
            ?.SetUIActive(t), await this.SequenceItem?.PlaySequenceAsync("Select", new CustomPromise_1
                .CustomPromise))
    }
    CheckBdActiveNewQuality(t = !1) {
        var s;
        t && !this.ItemData.PreAddedBdBuffData ? this.BtnTagTips.SetActive(!1) : ([t, s] = this.ItemData
            .PreAddedBuffIsActiveNewQuality(), this.BtnTagTips.SetActive(t), t && (this.BtnTagTips
                .UpdateQuality(s), this.BtnTagTips.UpdateDescForBuffSelect(s)))
    }
}
exports.TrapDefenseBdBuffSelectBdItem = TrapDefenseBdBuffSelectBdItem;
//# sourceMappingURL=TrapDefenseBdBuffSelectBdItem.js.map
