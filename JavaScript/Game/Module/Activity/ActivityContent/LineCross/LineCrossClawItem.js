"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LineCrossClawItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class LineCrossClawItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UISprite],
            [5, UE.UISprite]
        ]
    }
    Refresh(s, e) {
        let i = "",
            r = "";
        switch (e) {
            case 0:
                this.Eid(), i = "T_CrosslineCraw1", r = "T_CrosslineCraw";
                break;
            case 1:
                this.Iid(), i = "T_CrosslineCraw1", r = "T_CrosslineCraw";
                break;
            case 2:
                this.Rxt(), i = "T_CrosslineCrawLine", r = "T_CrosslineCraw";
                break;
            default:
                this.Eid(), i = "T_CrosslineCraw1", r = "T_CrosslineCraw"
        }
        s && (i = "T_CrosslineCrawLineMystery", r = "T_CrosslineCrawLineMystery");
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i), s = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(r);
        this.SetTextureByPath(e, this.GetTexture(2)), this.SetTextureByPath(s, this.GetTexture(3))
    }
    Eid() {
        this.GetTexture(0)
            .SetColor(UE.Color.FromHex("764372")), this.GetTexture(1)
            .SetColor(UE.Color.FromHex("444dba")), this.GetTexture(2)
            .SetColor(UE.Color.FromHex("c594ff")), this.GetTexture(3)
            .SetColor(UE.Color.FromHex("c594ff")), this.GetSprite(4)
            .SetColor(UE.Color.FromHex("582e8c")), this.GetSprite(5)
            .SetColor(UE.Color.FromHex("582e8c")), this.GetSprite(4)
            .SetUIActive(!0), this.GetSprite(5)
            .SetUIActive(!0)
    }
    Iid() {
        this.GetTexture(0)
            .SetColor(UE.Color.FromHex("764372")), this.GetTexture(1)
            .SetColor(UE.Color.FromHex("6dac75")), this.GetTexture(2)
            .SetColor(UE.Color.FromHex("b2ffbf")), this.GetTexture(3)
            .SetColor(UE.Color.FromHex("b2ffbf")), this.GetSprite(4)
            .SetColor(UE.Color.FromHex("45945b")), this.GetSprite(5)
            .SetColor(UE.Color.FromHex("45945b")), this.GetSprite(4)
            .SetUIActive(!0), this.GetSprite(5)
            .SetUIActive(!0)
    }
    Rxt() {
        this.GetTexture(0)
            .SetColor(UE.Color.FromHex("4e4e4e")), this.GetTexture(1)
            .SetColor(UE.Color.FromHex("5d6161")), this.GetTexture(2)
            .SetColor(UE.Color.FromHex("c65959")), this.GetTexture(3)
            .SetColor(UE.Color.FromHex("c65959")), this.GetSprite(4)
            .SetUIActive(!1), this.GetSprite(5)
            .SetUIActive(!1)
    }
}
exports.LineCrossClawItem = LineCrossClawItem;
//# sourceMappingURL=LineCrossClawItem.js.map
