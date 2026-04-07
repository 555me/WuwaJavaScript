"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMonsterDetailView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
class PinballMonsterDetailView extends UiViewBase_1.UiViewBase {
    constructor(e) {
        super(e), this.u8i = 0, this.lqe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.SpineSkeletonAnimationComponent],
            [11, UE.UITexture],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UISprite]
        ]
    }
    OnStart() {
        var e = this.GetItem(0);
        e && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(e), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe.SetHelpCallBack(() => {
            0 < this.u8i && ConfigManager_1.ConfigManager.MonsterInfoConfig
        }))
    }
    OnAfterShowImplement() {
        super.OnAfterShowImplement(), this.RootItem && this.RootActor && this.R8C()
    }
    R8C() {
        this.L8C(), this.b8C(), this.w8C(), this.P8C(), this.gQC()
    }
    L8C() {
        var t = this.GetText(4);
        if (t) {
            let e = "";
            0 < this.u8i && ConfigManager_1.ConfigManager.MonsterInfoConfig && (e = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterName(this.u8i) || ""), t.SetText(e)
        }
    }
    b8C() {
        this.GetSprite(15) && 0 < this.u8i && ConfigManager_1.ConfigManager.MonsterInfoConfig
    }
    w8C() {
        var e = this.GetText(13),
            e = (e && e.SetText(""), this.GetText(14));
        e && (0 < this.u8i && ConfigManager_1.ConfigManager.MonsterInfoConfig, e.SetText(""))
    }
    P8C() {
        this.GetSpine(10)
    }
    gQC() {
        this.GetTexture(11) && 0 < this.u8i && ConfigManager_1.ConfigManager.MonsterInfoConfig
    }
}
exports.PinballMonsterDetailView = PinballMonsterDetailView;
//# sourceMappingURL=PinballMonsterDetailView.js.map