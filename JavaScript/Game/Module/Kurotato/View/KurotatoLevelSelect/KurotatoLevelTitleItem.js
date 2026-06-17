"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevelTitleItemTemplateData = exports.KurotatoLevelTitleItem = void 0;
const UE = require("ue"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoLevelTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture]
        ]
    }
    Refresh(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.TextId), this.SetTextureByPath(t.BgPath, this
            .GetTexture(1))
    }
}
exports.KurotatoLevelTitleItem = KurotatoLevelTitleItem;
class KurotatoLevelTitleItemTemplateData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new KurotatoLevelTitleItem
    }
}
exports.KurotatoLevelTitleItemTemplateData = KurotatoLevelTitleItemTemplateData;
//# sourceMappingURL=KurotatoLevelTitleItem.js.map
