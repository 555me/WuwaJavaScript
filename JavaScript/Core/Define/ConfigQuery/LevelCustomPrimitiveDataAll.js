"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configLevelCustomPrimitiveDataAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    LevelCustomPrimitiveData_1 = require("../Config/LevelCustomPrimitiveData"),
    DB = "db_levelcustomprimitivedata.db",
    FILE = "UniverseEditor/LevelPlay/CustomPrimitiveData_*",
    TABLE = "LevelCustomPrimitiveData",
    COMMAND = "select BinData from `LevelCustomPrimitiveData`",
    KEY_PREFIX = "LevelCustomPrimitiveDataAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLevelCustomPrimitiveDataAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configLevelCustomPrimitiveDataAll.GetConfigList");
exports.configLevelCustomPrimitiveDataAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (t) {
                var o = KEY_PREFIX + ")";
                const n = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (n) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), n
            }
            const n = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                e = LevelCustomPrimitiveData_1.LevelCustomPrimitiveData.getRootAsLevelCustomPrimitiveData(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                n.push(e)
            }
            return t && (o = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(o, n, n.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), n
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LevelCustomPrimitiveDataAll.js.map
