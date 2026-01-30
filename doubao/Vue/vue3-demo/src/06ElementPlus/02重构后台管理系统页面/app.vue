<template>
  <div class="todo-manager2">
    <!-- 页面标题 -->
    <el-page-header content="待办事项管理" />

    <!-- 搜索+新增表单区域 -->
    <el-card shadow="hover" class="search-card">
      <el-form :model="searchForm" inline @submit.prevent="fetchTodoList">
        <el-form-item label="待办内容：">
          <el-input
            v-model="searchForm.text"
            placeholder="请输入待办内容搜索"
            clearable
            style="width: 200px"
            />
        </el-form-item>
        <el-form-item label="完成状态：">
          <el-select v-model="searchForm.done" placeholder="全部" clearable>
            <el-option label="已完成" :value="true" />
            <el-option label="未完成" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchTodoList" icon="el-icon-search">
            搜索
          </el-button>
          <el-button @click="resetSearchForm" icon="el-icon-refresh">
            重置
          </el-button>
          <el-button type="success" @click="openAddDialog" icon="el-icon-plus">
            新增待办
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 待办列表表格 -->
    <el-card shadow="hover" class="table-card" style="margin-top: 20px">
      <!-- 加载状态 -->
      <el-skeleton v-if="loading" :rows="5" animated />

      <el-table
        v-else
        :data="todoList"
        border
        stripe
        style="width: 100%"
        @selection-change="handleSelectionChange"
        >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column prop="text" label="待办内容" min-width="300" />
        <el-table-column
          prop="done"
          label="完成状态"
          width="100"
          align="center"
          >
          <template #default="scope">
            <el-tag :type="scope.row.done ? 'success' : 'warning'">
              {{ scope.row.done ? '已完成' : '未完成' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="创建时间"
          width="180"
          align="center"
          />
        <el-table-column label="操作" width="200" align="center">
          <template #default="scope">
            <el-button
              type="primary"
              size="small"
              @click="toggleTodoStatus(scope.row.id)"
              >
              {{ scope.row.done ? '标记未完成' : '标记已完成' }}
            </el-button>
            <el-button
              type="danger"
              size="small"
              @click="deleteTodo(scope.row.id)"
              >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页组件 -->
      <el-pagination
        v-if="todoList.length"
        style="margin-top: 20px; text-align: right"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.pageNum"
        :page-sizes="[5, 10, 20, 50]"
        :page-size="pagination.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </el-card>

    <!-- 新增待办弹窗 -->
    <el-dialog
      v-model="addDialogVisible"
      title="新增待办事项"
      width="500px"
      @close="resetAddForm"
    >
      <el-form
        :model="addForm"
        :rules="addFormRules"
        ref="addFormRef"
        label-width="80px"
      >
        <el-form-item label="待办内容" prop="text">
          <el-input
            v-model="addForm.text"
            type="textarea"
            placeholder="请输入待办内容"
            rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAddForm">确认新增</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useTodoStore } from './store/todoStore';

// 1. 引入Pinia Store
const todoStore = useTodoStore();

// 2. 搜索表单数据
const searchForm = reactive({
  text: '',
  done: ''
});

// 3. 分页参数
const pagination = reactive({
  pageNum: 1,
  pageSize: 10
});

// 4. 表格数据与加载状态
const todoList = ref([]);
const loading = ref(false);
const firstLoading = ref(true);
const total = ref(0);

// 5. 新增弹窗相关
const addDialogVisible = ref(false);
const addFormRef = ref(null);
const addForm = reactive({
  text: ''
});
// 新增表单校验规则
const addFormRules = reactive({
  text: [
    { required: true, message: '请输入待办内容', trigger: 'blur' },
    { min: 2, max: 100, message: '长度在2~100个字符', trigger: 'blur' }
  ]
});

// 6. 页面挂载后加载数据
onMounted(() => {
  fetchTodoList();
});

// 7. 获取待办列表（模拟分页+搜索）
function fetchTodoList() {

    loading.value = true;
  // 模拟接口请求（实际项目中替换为Axios请求）
  setTimeout(() => {
    // 模拟原始数据
    // let mockData = [
    //   { id: 1, text: '学习Element Plus表格组件', done: true, createTime: '2026-01-23 10:00:00' },
    //   { id: 2, text: '掌握Form表单校验', done: false, createTime: '2026-01-23 11:00:00' },
    //   { id: 3, text: '整合Pinia与Element Plus', done: false, createTime: '2026-01-23 12:00:00' },
    //   { id: 4, text: '实现分页功能', done: true, createTime: '2026-01-23 13:00:00' },
    //   { id: 5, text: '测试弹窗组件', done: false, createTime: '2026-01-23 14:00:00' }
    // ];
    // localStorage.setItem('todo-list',JSON.stringify(mockData));

    let mockData = JSON.parse(localStorage.getItem('todo-list'));

    // 搜索过滤
    if (searchForm.text) {
      mockData = mockData.filter(item => item.text.includes(searchForm.text));
    }
    if (searchForm.done !== '') {
      mockData = mockData.filter(item => item.done === searchForm.done);
    }

    // 分页处理
    total.value = mockData.length;
    const start = (pagination.pageNum - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    todoList.value = mockData.slice(start, end);

    loading.value = false;
  }, 500);

}

// 8. 重置搜索表单
function resetSearchForm() {
  searchForm.text = '';
  searchForm.done = '';
  fetchTodoList();
}

// 9. 打开新增弹窗
function openAddDialog() {
  addDialogVisible.value = true;
}

// 10. 重置新增表单
function resetAddForm() {
  addFormRef.value?.resetFields();
  addForm.text = '';
}

// 11. 提交新增表单
function submitAddForm() {
  addFormRef.value.validate((valid) => {
    if (valid) {
      // 调用Pinia的新增方法
      todoStore.addTodoApi(addForm.text);
      ElMessage.success('新增待办成功！');
      addDialogVisible.value = false;
      fetchTodoList(); // 重新加载列表
    } else {
      ElMessage.error('请填写正确的待办内容！');
      return false;
    }
  });
}

// 12. 切换待办状态
function toggleTodoStatus(id) {
  todoStore.toggleTodo(id);
  ElMessage.success('状态修改成功！');
  fetchTodoList();
}

// 13. 删除待办（带确认弹窗）
function deleteTodo(id) {
  ElMessageBox.confirm(
    '确定要删除该待办事项吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    todoStore.delTodoApi(id);
    ElMessage.success('删除成功！');
    fetchTodoList();
  }).catch(() => {
    ElMessage.info('已取消删除');
  });
}

// 14. 分页相关方法
function handleSizeChange(val) {
  pagination.pageSize = val;
  fetchTodoList();
}
function handleCurrentChange(val) {
  pagination.pageNum = val;
  fetchTodoList();
}

// 15. 表格多选事件（可选）
function handleSelectionChange(val) {
  console.log('选中的行：', val);
}
</script>

<style scoped>
.todo-manager {
  max-width: 1200px;
  margin: 20px auto;
  padding: 0 15px;
}
.search-card {
  margin-bottom: 0;
}
.table-card {
  padding: 20px;
}
</style>