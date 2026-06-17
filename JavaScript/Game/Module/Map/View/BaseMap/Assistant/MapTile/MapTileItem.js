"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapTileItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    HD_TEXTURE_NAME = new UE.FName("HDTexture"),
    HD_SCALAR_NAME = new UE.FName("UseHDPicture");
class MapTileItem {
    constructor(e) {
        this.Param = e, this.IsStreaming = !0, this.IsVisible = !1, this.Y__ = void 0, this.z__ = void 0, this.X__ =
            void 0, this.MUe = ResourceSystem_1.ResourceSystem.InvalidId, this._Tf = e => {
                this.MUe = ResourceSystem_1.ResourceSystem.InvalidId, this.Y__.LoadMapTileCallBack(e)
            }, this.Y__ = e, this.z__ = Vector_1.Vector.Create(e.AnchorOffset.X, e.AnchorOffset.Y, 0);
        e = e.MapTile;
        this.X__ = Vector2D_1.Vector2D.Create(2 * e.GetWidth(), 2 * e.GetHeight())
    }
    OnLoad() {
        const t = this.Y__.AssetData;
        var e = this.Y__.MapType;
        const s = this.Y__.TileX,
            i = this.Y__.TileY,
            o = this.Y__.MapTile;
        var r = this.Y__.FogDefaultColor;
        const h = this.Y__.MapId;
        t && !StringUtils_1.StringUtils.IsEmpty(t.MapTilePath) ? (this.MUe = ResourceSystem_1.ResourceSystem
            .LoadAsync(t.MapTilePath, UE.Texture, this._Tf, 102, "Ui.MapUi"), Info_1.Info
            .IsPcOrGamepadPlatform() && !StringUtils_1.StringUtils.IsEmpty(t.HdMapTilePath) && 2 === e && (this
                .MUe = ResourceSystem_1.ResourceSystem.LoadAsync(t.HdMapTilePath, UE.Texture, e => {
                    void 0 === e && Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63,
                            "[地图系统]->loadHdCallback 高清切块贴图为空", ["MapId", h], ["TileX", s], ["TileY", i], [
                                "assetData", t
                            ]), o.SetCustomMaterialScalarParameter(HD_SCALAR_NAME, 1), o
                        .SetCustomMaterialTextureParameter(HD_TEXTURE_NAME, e)
                }, 102, "Ui.MapUi"))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63, "[地图系统]->切块贴图为空",
            ["MapId", h], ["TileX", s], ["TileY", i]), o.SetTexture(void 0), o.SetColor(r))
    }
    OnUnload() {
        var e = this.Y__.MapTile,
            t = this.Y__.FogDefaultColor;
        e.SetTexture(void 0), e.SetColor(t)
    }
    GetPreloadThreshold() {
        return this.X__
    }
    GetUiPosition() {
        return this.z__
    }
    ReleaseLoadHandle() {
        this.MUe !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(
            this.MUe), this.MUe = ResourceSystem_1.ResourceSystem.InvalidId)
    }
}
exports.MapTileItem = MapTileItem;
//# sourceMappingURL=MapTileItem.js.map
