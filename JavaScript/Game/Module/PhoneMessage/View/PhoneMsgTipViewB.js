"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgTipViewB = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiFloatTween_1 = require("../../Util/Lgui/LguiFloatTween"),
    PhoneSystemDefine_1 = require("../PhoneSystemDefine"),
    CLOSE_TIME = 4e3;
class PhoneMsgTipViewB extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Fsf = void 0, this.Ybe = CLOSE_TIME, this.vNi = !1, this.Hea = void 0, this.fLf = void 0, this.gLf = void 0, this.CLf = void 0, this.pLf = void 0, this.Wpu = (i, e) => {
            var t;
            "Close_UI" === e && this.CloseMe(), "Particle_In" === e && (e = void 0, t = UiManager_1.UiManager.GetViewByName("BattleView").OpenParam) && (e = t.GetTopPanelPhoneMsgButtonItem()) && this.vLf(e)
        }, this.TipsWorldPos = Vector_1.Vector.Create(0, 0, 0), this.cUf = !1, this.raf = () => {
            this.cUf = !0, this.CloseMe()
        }, this.OnAfterDestroyImplement = () => {
            this.cUf && UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", this.Fsf)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.raf]
        ]
    }
    OnStart() {
        this.Fsf = this.OpenParam, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), void 0 === this.Fsf && this.CloseMe(), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnTick(i) {
        this.vNi || (this.Ybe -= i, i = this.Ybe / CLOSE_TIME, this.GetSprite(1).SetFillAmount(i), this.Ybe <= 0 && (this.vNi = !0, this.Hea?.StopSequenceByKey("Out"), this.Hea?.PlayLevelSequenceByName("Out")))
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0, this.fLf?.Destroy(), this.gLf?.Destroy()
    }
    GetMessageDataId() {
        return this.Fsf?.Id
    }
    vLf(i) {
        this.fLf = new LguiFloatTween_1.LguiFloatTween, this.fLf.BindUpdateTween(i => {
            this.TipsWorldPos.X = i, this.RootItem.SetUIWorldLocation(this.TipsWorldPos.ToUeVectorOld())
        }), this.gLf = new LguiFloatTween_1.LguiFloatTween, this.gLf.BindUpdateTween(i => {
            this.TipsWorldPos.Z = i, this.RootItem.SetUIWorldLocation(this.TipsWorldPos.ToUeVectorOld())
        });
        var e = PhoneSystemDefine_1.TIPS_ITEM_FLY_TO_LOCATION_DURATION,
            t = this.RootItem.D_K2_GetComponentLocation(),
            i = i.D_K2_GetComponentLocation();
        this.TipsWorldPos.DeepCopy(t), this.fLf.PlayTween(t.X, i.X, e, this.CLf), this.gLf.PlayTween(t.Z, i.Z, e, this.pLf)
    }
}
exports.PhoneMsgTipViewB = PhoneMsgTipViewB;
//# sourceMappingURL=PhoneMsgTipViewB.js.map