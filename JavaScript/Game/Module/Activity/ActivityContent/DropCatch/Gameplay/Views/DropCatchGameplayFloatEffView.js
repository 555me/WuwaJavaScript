"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayFloatEffView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    DropCatchGameplayPoolPanelBase_1 = require("./DropCatchGameplayPoolPanelBase"),
    TWEENTIME = 1.2;
class DropCatchGameplayFloatEffView extends DropCatchGameplayPoolPanelBase_1.DropCatchGameplayPoolPanelBase {
    constructor() {
        super(...arguments), this.TCa = void 0, this.XKg = void 0, this.YKg = Vector2D_1.Vector2D.Create(), this.JKg = Vector2D_1.Vector2D.Create(), this.zKg = t => {
            this.GetRootItem().SetAnchorOffset(t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIArtText]
        ]
    }
    OnStart() {
        this.XKg = (0, puerts_1.toManualReleaseDelegate)(this.zKg)
    }
    OnBeforeShow() {
        var t = this.OpenParam;
        this.InitPos(t.Pos), StringUtils_1.StringUtils.IsEmpty(t.Icon) ? this.GetItem(2)?.SetUIActive(!1) : (this.GetItem(2)?.SetUIActive(!0), this.TrySetSpriteByPath(t.Icon, this.GetSprite(0), !0)), void 0 !== t.Score ? ((t.IsOrangeScore ? (this.GetItem(3)?.SetUIActive(!1), this.GetItem(4)?.SetUIActive(!0), this.GetArtText(5)) : (this.GetItem(3)?.SetUIActive(!0), this.GetItem(4)?.SetUIActive(!1), this.GetArtText(1)))?.SetText(t.Score.toString()), AudioSystem_1.AudioSystem.PostEvent("play_ui_goldcatch_efx_buff_time")) : (this.GetItem(3)?.SetUIActive(!1), this.GetItem(4)?.SetUIActive(!1))
    }
    InitPos(t) {
        this.YKg.Set(t.X, t.Y), this.JKg.Set(t.X, t.Y + 100), this.GetRootItem().SetAnchorOffset(t.ToUeVector2D(!0))
    }
    OnAfterShow() {
        this.ZKg(this.YKg, this.JKg, TWEENTIME, 5), this.eQg()
    }
    ZKg(t, i, e, s) {
        this.xCa(), this.TCa = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World, this.XKg, t.ToUeVector2D(), i.ToUeVector2D(), e, 0, s), this.TCa.OnCompleteCallBack.Bind(() => {
            this.OnRecycle?.(this)
        })
    }
    eQg() {
        this.GetRootItem().PlayUIItemAlphaTween(1, 0, TWEENTIME)
    }
    xCa() {
        this.TCa && (this.TCa.Kill(), this.TCa = void 0)
    }
    OnBeforeDestroy() {
        this.xCa(), (0, puerts_1.releaseManualReleaseDelegate)(this.zKg)
    }
}
exports.DropCatchGameplayFloatEffView = DropCatchGameplayFloatEffView;
//# sourceMappingURL=DropCatchGameplayFloatEffView.js.map