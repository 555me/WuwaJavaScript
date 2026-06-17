"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleLevelAttrItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringBuilder_1 = require("../../../../../Core/Utils/StringBuilder"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleLevelAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite]
        ]
    }
    EUf(t, e) {
        var r = new StringBuilder_1.StringBuilder;
        return r.Append(t ? "<color=#97ff86>" : "<color=#c25757>"), r.Append(e), r.Append("</color>"), r
            .ToString()
    }
    Refresh(r, t, e) {
        var i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorAttrConfig(r.AttrId);
        if (i) {
            let t = "";
            var l = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel(),
                o = l < r.Level && r.IsSpecial,
                o = (this.GetSprite(4)
                    .SetUIActive(o), this.GetItem(0)
                    .SetUIActive(!o && r.IsShowBg), this.SetTextureByPath(i.Icon, this.GetTexture(1)),
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name), i.IsNumber),
                n = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetAttrValueByType(r.AttrId, r.Level);
            let e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetAttrValueByType(r.AttrId, l);
            r.IsSpecial && (e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetAttrValueByType(r.AttrId,
                r.Level - 1));
            var a = (n = i.IsPercent ? n / 100 : n) - (e = i.IsPercent ? e / 100 : e),
                s = 0 < a ? StringUtils_1.StringUtils.Format("+{0}", a.toString()) : a.toString(),
                _ = e.toString(),
                n = n.toString(),
                s = i.IsPercent ? StringUtils_1.StringUtils.Format("{0}%", s) : s,
                _ = i.IsPercent ? StringUtils_1.StringUtils.Format("{0}%", _) : _,
                n = i.IsPercent ? StringUtils_1.StringUtils.Format("{0}%", n) : n;
            t = 0 !== a ? (i = r.Level > l, o ? (s = this.EUf(i, s), i ? StringUtils_1.StringUtils.Format(
                    "{0}{1}", _, s) : n) : (a = StringUtils_1.StringUtils.Format(MultiTextLang_1
                        .configMultiTextLang.GetLocalTextNew("MotorBike_Status_Speed_LvUp"), _, n), r =
                    StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                        "MotorBike_Status_Speed_Lv"), n), a = this.EUf(i, a), i ? a : r)) : o ? n :
                StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "MotorBike_Status_Speed_Lv"), n), this.GetText(3)
                .SetText(t)
        }
    }
}
exports.MotorcycleLevelAttrItem = MotorcycleLevelAttrItem;
//# sourceMappingURL=MotorcycleLevelAttrItem.js.map
