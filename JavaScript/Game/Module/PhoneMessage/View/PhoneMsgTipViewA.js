"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgTipViewA = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class PhoneMsgTipViewA extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.wlf = void 0, this.Hea = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), e && this.OnRefreshByData(e)
    }
    OnRefreshByData(e) {
        this.wlf = e;
        var s, e = this.wlf.WhichChat,
            e = ModelManager_1.ModelManager.PhoneMsgModel.GetChatPartnerConfigNew(e);
        this.wlf && e && ((s = this.GetText(6))
            .bGameRichText = !0, s.richText = !0, s = e.Icon, this.SetTextureByPath(s, this.GetTexture(1)))
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0, this.RootActor.OnSequencePlayEvent.Unbind()
    }
    GetMessageDataId() {
        return this.wlf?.Id
    }
}
exports.PhoneMsgTipViewA = PhoneMsgTipViewA;
//# sourceMappingURL=PhoneMsgTipViewA.js.map
