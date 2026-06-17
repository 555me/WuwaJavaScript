"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleFavorLockComponent = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RoleFavorDefine_1 = require("../../RoleFavorDefine"),
    RoleFavorLockItem_1 = require("../../RoleFavorLockItem"),
    RoleFavorViewComponentBase_1 = require("./RoleFavorViewComponentBase");
class RoleFavorLockComponent extends RoleFavorViewComponentBase_1.RoleFavorViewComponentBase {
    constructor() {
        super(...arguments), this.Sui = void 0, this.huo = [], this.x0d = () => new RoleFavorLockItem_1
            .RoleFavorLockItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.Sui = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.x0d, this.GetItem(5)
            .GetOwner())
    }
    OnBeforeDestroy() {
        this._uo(), this.huo = []
    }
    OnSetData(e) {
        this.huo = []
    }
    OnRefreshView() {
        this.Ubt(), this.uuo(), this.cuo()
    }
    _uo() {
        this.Sui && (this.Sui.ClearChildren(), this.Sui = void 0)
    }
    cuo() {
        this.huo = this.muo(), this.Sui?.RefreshByData(this.huo)
    }
    Ubt() {
        var e = this.duo();
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(2), e)
    }
    uuo() {
        var e = this.GetItem(4),
            t = this.GetItem(3);
        3 === this.ContentData.FavorContentType && 1 === this.ContentData.FavorActionParamType ? (e.SetUIActive(
            !0), t.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(1),
            "FavorUnlockNewIdleAction")) : (e.SetUIActive(!1), t.SetUIActive(!1))
    }
    duo() {
        let e = "";
        switch (this.ContentData.FavorContentType) {
            case 3:
                e = "FavorUnlockActionCondition";
                break;
            case 1:
            case 2:
                e = "FavorUnlockkStoryCondition";
                break;
            case 4:
                e = "FavorUnlockPreciousItemCondition";
                break;
            case 0:
                e = "FavorUnlockVoiceCondition"
        }
        return e
    }
    muo() {
        var e = this.ContentData.ConfigId,
            t = this.ContentData.ConfigConGroupId;
        return this.Cuo(e, t)
    }
    Cuo(i, e) {
        var o = [],
            r = this.ContentData.RoleId,
            a = this.ContentData.FavorContentType,
            e = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionGroupConfig(e);
        if (e) {
            var n = e.GroupId,
                s = n.length;
            for (let t = 0; t < s; t++) {
                var l = n[t],
                    h = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(l);
                let e = !1;
                e = 3 === a ? ModelManager_1.ModelManager.MotionModel.IsCondtionFinish(r, i, l) : ModelManager_1
                    .ModelManager.RoleFavorConditionModel.IsConditionFinish(r, a, i, l);
                l = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(h.Description);
                o.push(new RoleFavorDefine_1.RoleFavorLockItemData(!e, l ?? ""))
            }
        }
        return o
    }
}
exports.RoleFavorLockComponent = RoleFavorLockComponent;
//# sourceMappingURL=RoleFavorLockComponent.js.map
