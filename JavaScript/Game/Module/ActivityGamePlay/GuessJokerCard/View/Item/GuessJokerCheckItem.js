"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerCheckItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    GlobalData_1 = require("../../../../../GlobalData"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils");
class GuessJokerCheckItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xag = void 0, this.Bag = void 0, this._Ke = !1, this.VLf = void 0, this.Delegate = void 0, this.Igo = new UE.Vector2D, this.l$t = new UE.Vector2D, this.HLf = e => {
            var s;
            this.RootItem && (s = this.Igo.X + (this.l$t.X - this.Igo.X) * e, e = this.Igo.Y + (this.l$t.Y - this.Igo.Y) * e, this.RootItem.SetAnchorOffset(new UE.Vector2D(s, e)))
        }, this.jLf = () => {
            this._Ke = !1, this.VLf?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnBeforeShow() {
        this.SetUiActive(!1)
    }
    OnStart() {
        this.Delegate = (0, puerts_1.toManualReleaseDelegate)(this.HLf)
    }
    OnBeforeDestroy() {
        this.StopMove(), this.Delegate && ((0, puerts_1.releaseManualReleaseDelegate)(this.HLf), this.Delegate = void 0)
    }
    ShowAndMoveToCards(e, s) {
        var t;
        0 === e.length ? s?.() : (this.StopMove(), this.kag(), (t = e[0]) ? (t = t.GetCurrentPosition(), t = new Vector2D_1.Vector2D(t.X, t.Y + GuessJokerDefine_1.GUESS_JOKER_CARD_CHECK_ITEM_UP_OFFSET), this.RootItem.SetAnchorOffset(t.ToUeVector2D()), this.SetUiActive(!0), 1 === e.length ? this.qag(e[0], s) : this.Oag(e, 1, () => {
            s?.()
        })) : (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "第一张卡牌不存在"), s?.()))
    }
    Oag(e, s, t) {
        this.kag(), this.Bag = TimerSystem_1.TimerSystem.Delay(() => {
            this.Gag(e, s, t)
        }, GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerCheckItemStayTime"))
    }
    Gag(e, s, t) {
        var i;
        s >= e.length ? this.qag(e[e.length - 1], t) : (i = e[s]) ? (i = i.GetCurrentPosition(), i = new Vector2D_1.Vector2D(i.X, i.Y + GuessJokerDefine_1.GUESS_JOKER_CARD_CHECK_ITEM_UP_OFFSET), this.Fag(i, () => {
            this.Oag(e, s + 1, t)
        }, GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerCheckItemMoveTime"))) : (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, `卡牌索引${s}不存在`), this.qag(e[e.length - 1], t))
    }
    Fag(e, s, t = GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerCheckItemMoveTime")) {
        this._Ke && this.StopMove(), this.VLf = s, this._Ke = !0;
        s = this.$Lf(), e = e.ToUeVector2D();
        Math.abs(s.X - e.X) < .01 && Math.abs(s.Y - e.Y) < .01 ? this.jLf() : (this.Igo.X = s.X, this.Igo.Y = s.Y, this.l$t.X = e.X, this.l$t.Y = e.Y, this.xag = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.Delegate, 0, 1, t / 1e3, 0, 6), this.xag && this.xag.OnCompleteCallBack.Bind(this.jLf))
    }
    qag(e, s) {
        this.kag();
        var t = e.GetCurrentPosition();
        const i = new Vector2D_1.Vector2D(t.X, t.Y);
        this.Bag = TimerSystem_1.TimerSystem.Delay(() => {
            this.Fag(i, () => {
                s?.(), e.SetCheckCardItem(!0), this.HideItem()
            })
        }, GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerCheckItemStayTime"))
    }
    StopMove() {
        this.xag && (this.xag.Kill(), this.xag.OnCompleteCallBack.Unbind(), this.xag = void 0), this._Ke = !1, this.VLf = void 0
    }
    $Lf() {
        return this.RootItem ? this.RootItem.GetAnchorOffset() : new UE.Vector2D(0, 0)
    }
    HideItem() {
        this.StopMove(), this.kag(), this.SetUiActive(!1)
    }
    kag() {
        this.Bag && (TimerSystem_1.TimerSystem.Has(this.Bag) && TimerSystem_1.TimerSystem.Remove(this.Bag), this.Bag = void 0)
    }
}
exports.GuessJokerCheckItem = GuessJokerCheckItem;
//# sourceMappingURL=GuessJokerCheckItem.js.map