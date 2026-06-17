"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapSubMapItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../Util/LguiUtil");
class WorldMapSubMapItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.MultiMapConfigId = 0, this.OnToggleStateChange = e => {
            1 === e && (ModelManager_1.ModelManager.WorldMapModel.WorldMapCurrentMultiMapId = this
                .MultiMapConfigId, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .WorldMapSelectMultiMap, this.MultiMapConfigId), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.WorldMapSubMapChanged, this.GridIndex))
        }
    }
    Refresh(e, t, i) {
        this.MultiMapConfigId = e.Id, this.GridIndex = i, this.GetExtendToggle(3)
            ?.SetToggleState(t ? 1 : 0, !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.FloorName);
        var i = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(),
            t = ConfigManager_1.ConfigManager.MapConfig?.GetSubMapConfigByAreaId(i);
        e.Area.includes(i) || !e.Area.includes(i) && 0 === e.Floor && !t ? (i = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath("SP_MultiMapCurrentAreaIcon"), StringUtils_1.StringUtils
            .IsEmpty(i) || (t = this.GetSprite(0)
                ?.GetOwner()
                ?.GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass()), this
                .SetExtendToggleSpriteTransitionByPath(i, t), this.SetSpriteByPath(i, this.GetSprite(1), !1)
                )) : StringUtils_1.StringUtils.IsEmpty(e.FloorIcon) || (t = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(e.FloorIcon), StringUtils_1.StringUtils.IsEmpty(t)) || (i =
            this.GetSprite(0)
            ?.GetOwner()
            ?.GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass()), this
            .SetExtendToggleSpriteTransitionByPath(t, i), this.SetSpriteByPath(t, this.GetSprite(1), !1))
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIExtendToggle]
        ]
    }
    OnStart() {
        this.GetExtendToggle(3)
            ?.OnStateChange.Add(this.OnToggleStateChange)
    }
    OnSelected(e) {
        this.GetExtendToggle(3)
            ?.SetToggleState(1, e)
    }
    OnDeselected(e) {
        this.GetExtendToggle(3)
            ?.SetToggleState(0, e)
    }
}
exports.WorldMapSubMapItem = WorldMapSubMapItem;
//# sourceMappingURL=WorldMapSubMapItem.js.map
